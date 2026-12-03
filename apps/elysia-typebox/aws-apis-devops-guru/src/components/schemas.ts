import { t } from 'elysia'

export const NotificationChannelIdSchema = t.String({
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const AddNotificationChannelResponseSchema = t.Object({
  Id: t.Intersect([NotificationChannelIdSchema, t.Unknown()]),
})

export const TopicArnSchema = t.String({
  pattern: '^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\\d{12}:[^:]+$',
  minLength: 36,
  maxLength: 1024,
})

export const SnsChannelConfigSchema = t.Object(
  { TopicArn: t.Optional(t.Intersect([TopicArnSchema, t.Unknown()])) },
  {
    description:
      '<p> Contains the Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
  },
)

export const InsightSeveritySchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH'], { default: undefined })

export const InsightSeveritiesSchema = t.Array(InsightSeveritySchema, { minItems: 0, maxItems: 3 })

export const NotificationMessageTypeSchema = t.UnionEnum(
  ['NEW_INSIGHT', 'CLOSED_INSIGHT', 'NEW_ASSOCIATION', 'SEVERITY_UPGRADED', 'NEW_RECOMMENDATION'],
  { default: undefined },
)

export const NotificationMessageTypesSchema = t.Array(NotificationMessageTypeSchema, {
  minItems: 0,
  maxItems: 5,
})

export const NotificationFilterConfigSchema = t.Object(
  {
    Severities: t.Optional(t.Intersect([InsightSeveritiesSchema, t.Unknown()])),
    MessageTypes: t.Optional(t.Intersect([NotificationMessageTypesSchema, t.Unknown()])),
  },
  {
    description:
      ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. You can choose to specify which events or message types to receive notifications for. You can also choose to specify which severity levels to receive notifications for. ',
  },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const DeleteInsightResponseSchema = t.Object({})

export const NumOpenReactiveInsightsSchema = t.Integer({ maximum: 9007199254740991 })

export const NumOpenProactiveInsightsSchema = t.Integer({ maximum: 9007199254740991 })

export const NumMetricsAnalyzedSchema = t.Integer({ maximum: 9007199254740991 })

export const ResourceHoursSchema = t.Integer({ maximum: 9007199254740991 })

export const AnalyzedResourceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeAccountHealthResponseSchema = t.Object({
  OpenReactiveInsights: t.Intersect([NumOpenReactiveInsightsSchema, t.Unknown()]),
  OpenProactiveInsights: t.Intersect([NumOpenProactiveInsightsSchema, t.Unknown()]),
  MetricsAnalyzed: t.Intersect([NumMetricsAnalyzedSchema, t.Unknown()]),
  ResourceHours: t.Intersect([ResourceHoursSchema, t.Unknown()]),
  AnalyzedResourceCount: t.Optional(t.Intersect([AnalyzedResourceCountSchema, t.Unknown()])),
})

export const NumReactiveInsightsSchema = t.Integer({ maximum: 9007199254740991 })

export const NumProactiveInsightsSchema = t.Integer({ maximum: 9007199254740991 })

export const MeanTimeToRecoverInMillisecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeAccountOverviewResponseSchema = t.Object({
  ReactiveInsights: t.Intersect([NumReactiveInsightsSchema, t.Unknown()]),
  ProactiveInsights: t.Intersect([NumProactiveInsightsSchema, t.Unknown()]),
  MeanTimeToRecoverInMilliseconds: t.Intersect([
    MeanTimeToRecoverInMillisecondsSchema,
    t.Unknown(),
  ]),
})

export const AnomalyIdSchema = t.String({ pattern: '^[\\w~.-]*$', minLength: 1, maxLength: 100 })

export const AnomalySeveritySchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH'], { default: undefined })

export const AnomalyStatusSchema = t.UnionEnum(['ONGOING', 'CLOSED'], { default: undefined })

export const TimestampSchema = t.Date()

export const AnomalyTimeRangeSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' A time range that specifies when the observed unusual behavior in an anomaly started and ended. This is different from <code>AnomalyReportedTimeRange</code>, which specifies the time range when DevOps Guru opens and then closes an anomaly. ',
  },
)

export const AnomalyReportedTimeRangeSchema = t.Object(
  {
    OpenTime: t.Intersect([TimestampSchema, t.Unknown()]),
    CloseTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' A time range that specifies when DevOps Guru opens and then closes an anomaly. This is different from <code>AnomalyTimeRange</code>, which specifies the time range when DevOps Guru actually observes the anomalous behavior. ',
  },
)

export const PredictionTimeRangeSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' The time range during which anomalous behavior in a proactive anomaly or an insight is expected to occur. ',
  },
)

export const CloudWatchMetricsMetricNameSchema = t.String()

export const CloudWatchMetricsNamespaceSchema = t.String()

export const CloudWatchMetricsDimensionNameSchema = t.String()

export const CloudWatchMetricsDimensionValueSchema = t.String()

export const CloudWatchMetricsDimensionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CloudWatchMetricsDimensionNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([CloudWatchMetricsDimensionValueSchema, t.Unknown()])),
  },
  {
    description:
      ' The dimension of an Amazon CloudWatch metric that is used when DevOps Guru analyzes the resources in your account for operational problems and anomalous behavior. A dimension is a name/value pair that is part of the identity of a metric. A metric can have up to 10 dimensions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension">Dimensions</a> in the <i>Amazon CloudWatch User Guide</i>. ',
  },
)

export const CloudWatchMetricsDimensionsSchema = t.Array(CloudWatchMetricsDimensionSchema)

export const CloudWatchMetricsStatSchema = t.UnionEnum(
  ['Sum', 'Average', 'SampleCount', 'Minimum', 'Maximum', 'p99', 'p90', 'p50'],
  { default: undefined },
)

export const CloudWatchMetricsUnitSchema = t.String()

export const CloudWatchMetricsPeriodSchema = t.Integer({ maximum: 9007199254740991 })

export const MetricValueSchema = t.Number({ format: 'double' })

export const TimestampMetricValuePairSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MetricValue: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  { description: 'A pair that contains metric values at the respective timestamp.' },
)

export const TimestampMetricValuePairListSchema = t.Array(TimestampMetricValuePairSchema)

export const CloudWatchMetricDataStatusCodeSchema = t.UnionEnum(
  ['Complete', 'InternalError', 'PartialData'],
  { default: undefined },
)

export const CloudWatchMetricsDataSummarySchema = t.Object(
  {
    TimestampMetricValuePairList: t.Optional(
      t.Intersect([TimestampMetricValuePairListSchema, t.Unknown()]),
    ),
    StatusCode: t.Optional(t.Intersect([CloudWatchMetricDataStatusCodeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the analyzed metrics that displayed anomalous behavior. ',
  },
)

export const CloudWatchMetricsDetailSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([CloudWatchMetricsMetricNameSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([CloudWatchMetricsNamespaceSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([CloudWatchMetricsDimensionsSchema, t.Unknown()])),
    Stat: t.Optional(t.Intersect([CloudWatchMetricsStatSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([CloudWatchMetricsUnitSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([CloudWatchMetricsPeriodSchema, t.Unknown()])),
    MetricDataSummary: t.Optional(t.Intersect([CloudWatchMetricsDataSummarySchema, t.Unknown()])),
  },
  { description: ' Information about an Amazon CloudWatch metric. ' },
)

export const CloudWatchMetricsDetailsSchema = t.Array(CloudWatchMetricsDetailSchema)

export const PerformanceInsightsMetricDisplayNameSchema = t.String()

export const PerformanceInsightsMetricUnitSchema = t.String()

export const PerformanceInsightsMetricNameSchema = t.String()

export const PerformanceInsightsMetricGroupSchema = t.String()

export const PerformanceInsightsMetricDimensionSchema = t.String()

export const PerformanceInsightsMetricDimensionsSchema = t.Array(
  PerformanceInsightsMetricDimensionSchema,
)

export const PerformanceInsightsMetricLimitIntegerSchema = t.Integer({ minimum: 1, maximum: 10 })

export const PerformanceInsightsMetricDimensionGroupSchema = t.Object(
  {
    Group: t.Optional(t.Intersect([PerformanceInsightsMetricGroupSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([PerformanceInsightsMetricDimensionsSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PerformanceInsightsMetricLimitIntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions: <code>db.sql.id</code>, <code>db.sql.db_id</code>, <code>db.sql.statement</code>, and <code>db.sql.tokenized_id</code>.</p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  },
)

export const PerformanceInsightsMetricFilterValueSchema = t.String()

export const PerformanceInsightsMetricFilterMapSchema = t.Record(
  t.String(),
  PerformanceInsightsMetricFilterValueSchema,
)

export const PerformanceInsightsMetricQuerySchema = t.Object(
  {
    Metric: t.Optional(t.Intersect([PerformanceInsightsMetricNameSchema, t.Unknown()])),
    GroupBy: t.Optional(t.Intersect([PerformanceInsightsMetricDimensionGroupSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([PerformanceInsightsMetricFilterMapSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A single query to be processed. Use these parameters to query the Performance Insights <code>GetResourceMetrics</code> API to retrieve the metrics for an anomaly. For more information, see <code> <a href="https://docs.aws.amazon.com/performance-insights/latest/APIReference/API_GetResourceMetrics.html">GetResourceMetrics</a> </code> in the <i>Amazon RDS Performance Insights API Reference</i>.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  },
)

export const PerformanceInsightsReferenceNameSchema = t.String()

export const PerformanceInsightsValueDoubleSchema = t.Number({ format: 'double' })

export const PerformanceInsightsReferenceScalarSchema = t.Object(
  { Value: t.Optional(t.Intersect([PerformanceInsightsValueDoubleSchema, t.Unknown()])) },
  {
    description:
      'A reference value to compare Performance Insights metrics against to determine if the metrics demonstrate anomalous behavior.',
  },
)

export const PerformanceInsightsReferenceMetricSchema = t.Object(
  { MetricQuery: t.Optional(t.Intersect([PerformanceInsightsMetricQuerySchema, t.Unknown()])) },
  { description: 'Information about a reference metric used to evaluate Performance Insights.' },
)

export const PerformanceInsightsReferenceComparisonValuesSchema = t.Object(
  {
    ReferenceScalar: t.Optional(
      t.Intersect([PerformanceInsightsReferenceScalarSchema, t.Unknown()]),
    ),
    ReferenceMetric: t.Optional(
      t.Intersect([PerformanceInsightsReferenceMetricSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Reference scalar values and other metrics that DevOps Guru displays on a graph in its console along with the actual metrics it analyzed. Compare these reference values to your actual metrics to help you understand anomalous behavior that DevOps Guru detected.',
  },
)

export const PerformanceInsightsReferenceDataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([PerformanceInsightsReferenceNameSchema, t.Unknown()])),
    ComparisonValues: t.Optional(
      t.Intersect([PerformanceInsightsReferenceComparisonValuesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Reference data used to evaluate Performance Insights to determine if its performance is anomalous or not.',
  },
)

export const PerformanceInsightsReferenceDataListSchema = t.Array(
  PerformanceInsightsReferenceDataSchema,
)

export const PerformanceInsightsStatTypeSchema = t.String()

export const PerformanceInsightsStatSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([PerformanceInsightsStatTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([PerformanceInsightsValueDoubleSchema, t.Unknown()])),
  },
  { description: 'A statistic in a Performance Insights collection.' },
)

export const PerformanceInsightsStatsSchema = t.Array(PerformanceInsightsStatSchema)

export const PerformanceInsightsMetricsDetailSchema = t.Object(
  {
    MetricDisplayName: t.Optional(
      t.Intersect([PerformanceInsightsMetricDisplayNameSchema, t.Unknown()]),
    ),
    Unit: t.Optional(t.Intersect([PerformanceInsightsMetricUnitSchema, t.Unknown()])),
    MetricQuery: t.Optional(t.Intersect([PerformanceInsightsMetricQuerySchema, t.Unknown()])),
    ReferenceData: t.Optional(
      t.Intersect([PerformanceInsightsReferenceDataListSchema, t.Unknown()]),
    ),
    StatsAtAnomaly: t.Optional(t.Intersect([PerformanceInsightsStatsSchema, t.Unknown()])),
    StatsAtBaseline: t.Optional(t.Intersect([PerformanceInsightsStatsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Details about Performance Insights metrics.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  },
)

export const PerformanceInsightsMetricsDetailsSchema = t.Array(
  PerformanceInsightsMetricsDetailSchema,
)

export const AnomalySourceDetailsSchema = t.Object(
  {
    CloudWatchMetrics: t.Optional(t.Intersect([CloudWatchMetricsDetailsSchema, t.Unknown()])),
    PerformanceInsightsMetrics: t.Optional(
      t.Intersect([PerformanceInsightsMetricsDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Details about the source of the anomalous operational data that triggered the anomaly.',
  },
)

export const InsightIdSchema = t.String({ pattern: '^[\\w-]*$', minLength: 1, maxLength: 100 })

export const StackNameSchema = t.String({
  pattern: '^[a-zA-Z*]+[a-zA-Z0-9-]*$',
  minLength: 1,
  maxLength: 128,
})

export const StackNamesSchema = t.Array(StackNameSchema)

export const CloudFormationCollectionSchema = t.Object(
  { StackNames: t.Optional(t.Intersect([StackNamesSchema, t.Unknown()])) },
  {
    description:
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
  },
)

export const AppBoundaryKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*|\\*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagValuesSchema = t.Array(TagValueSchema)

export const TagCollectionSchema = t.Object(
  {
    AppBoundaryKey: t.Intersect([AppBoundaryKeySchema, t.Unknown()]),
    TagValues: t.Intersect([TagValuesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A collection of Amazon Web Services tags.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
  },
)

export const TagCollectionsSchema = t.Array(TagCollectionSchema)

export const ResourceCollectionSchema = t.Object(
  {
    CloudFormation: t.Optional(t.Intersect([CloudFormationCollectionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagCollectionsSchema, t.Unknown()])),
  },
  {
    description:
      ' A collection of Amazon Web Services resources supported by DevOps Guru. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
  },
)

export const AnomalyLimitSchema = t.Number({ format: 'double' })

export const AnomalySourceSchema = t.String()

export const ResourceNameSchema = t.String()

export const ResourceTypeSchema = t.String({
  pattern: '^[a-zA-Z]+[a-zA-Z0-9-_:]*$',
  minLength: 1,
  maxLength: 256,
})

export const AnomalySourceMetadataSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([AnomalySourceSchema, t.Unknown()])),
    SourceResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    SourceResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Metadata about the detection source that generates proactive anomalies. The anomaly is detected using analysis of the metric data&#x2028; over a period of time',
  },
)

export const AnomalyResourceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Web Services resources in which DevOps Guru detected unusual behavior that resulted in the generation of an anomaly. When DevOps Guru detects multiple related anomalies, it creates and insight with details about the anomalous behavior and suggestions about how to correct the problem.',
  },
)

export const AnomalyResourcesSchema = t.Array(AnomalyResourceSchema)

export const AnomalyDescriptionSchema = t.String()

export const ProactiveAnomalySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AnomalyIdSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([AnomalySeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AnomalyStatusSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AnomalyTimeRange: t.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: t.Optional(
      t.Intersect([AnomalyReportedTimeRangeSchema, t.Unknown()]),
    ),
    PredictionTimeRange: t.Optional(PredictionTimeRangeSchema),
    SourceDetails: t.Optional(t.Intersect([AnomalySourceDetailsSchema, t.Unknown()])),
    AssociatedInsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    Limit: t.Optional(t.Intersect([AnomalyLimitSchema, t.Unknown()])),
    SourceMetadata: t.Optional(t.Intersect([AnomalySourceMetadataSchema, t.Unknown()])),
    AnomalyResources: t.Optional(t.Intersect([AnomalyResourcesSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AnomalyDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an anomaly. This object is returned by <code>ListAnomalies</code>.',
  },
)

export const AnomalyTypeSchema = t.UnionEnum(['CAUSAL', 'CONTEXTUAL'], { default: undefined })

export const AnomalyNameSchema = t.String()

export const ReactiveAnomalySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AnomalyIdSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([AnomalySeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AnomalyStatusSchema, t.Unknown()])),
    AnomalyTimeRange: t.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: t.Optional(
      t.Intersect([AnomalyReportedTimeRangeSchema, t.Unknown()]),
    ),
    SourceDetails: t.Optional(t.Intersect([AnomalySourceDetailsSchema, t.Unknown()])),
    AssociatedInsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    Type: t.Optional(t.Intersect([AnomalyTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AnomalyNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AnomalyDescriptionSchema, t.Unknown()])),
    CausalAnomalyId: t.Optional(t.Intersect([AnomalyIdSchema, t.Unknown()])),
    AnomalyResources: t.Optional(t.Intersect([AnomalyResourcesSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a reactive anomaly. This object is returned by <code>ListAnomalies</code>.',
  },
)

export const DescribeAnomalyResponseSchema = t.Object({
  ProactiveAnomaly: t.Optional(t.Intersect([ProactiveAnomalySchema, t.Unknown()])),
  ReactiveAnomaly: t.Optional(t.Intersect([ReactiveAnomalySchema, t.Unknown()])),
})

export const EventSourceOptInStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const AmazonCodeGuruProfilerIntegrationSchema = t.Object(
  { Status: t.Optional(t.Intersect([EventSourceOptInStatusSchema, t.Unknown()])) },
  {
    description:
      "Information about your account's integration with Amazon CodeGuru Profiler. This returns whether DevOps Guru is configured to consume recommendations generated from Amazon CodeGuru Profiler.",
  },
)

export const EventSourcesConfigSchema = t.Object(
  {
    AmazonCodeGuruProfiler: t.Optional(
      t.Intersect([AmazonCodeGuruProfilerIntegrationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
  },
)

export const DescribeEventSourcesConfigResponseSchema = t.Object({
  EventSources: t.Optional(t.Intersect([EventSourcesConfigSchema, t.Unknown()])),
})

export const InsightFeedbackOptionSchema = t.UnionEnum(
  [
    'VALID_COLLECTION',
    'RECOMMENDATION_USEFUL',
    'ALERT_TOO_SENSITIVE',
    'DATA_NOISY_ANOMALY',
    'DATA_INCORRECT',
  ],
  { default: undefined },
)

export const InsightFeedbackSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    Feedback: t.Optional(t.Intersect([InsightFeedbackOptionSchema, t.Unknown()])),
  },
  { description: ' Information about insight feedback received from a customer. ' },
)

export const DescribeFeedbackResponseSchema = t.Object({
  InsightFeedback: t.Optional(InsightFeedbackSchema),
})

export const InsightNameSchema = t.String({ pattern: '^[\\s\\S]*$', minLength: 1, maxLength: 530 })

export const InsightStatusSchema = t.UnionEnum(['ONGOING', 'CLOSED'], { default: undefined })

export const InsightTimeRangeSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' A time ranged that specifies when the observed behavior in an insight started and ended. ',
  },
)

export const SsmOpsItemIdSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 100 })

export const InsightDescriptionSchema = t.String()

export const ProactiveInsightSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InsightNameSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([InsightSeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InsightStatusSchema, t.Unknown()])),
    InsightTimeRange: t.Optional(InsightTimeRangeSchema),
    PredictionTimeRange: t.Optional(PredictionTimeRangeSchema),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    SsmOpsItemId: t.Optional(t.Intersect([SsmOpsItemIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([InsightDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a proactive insight. This object is returned by <code>ListInsights</code>.',
  },
)

export const ReactiveInsightSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InsightNameSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([InsightSeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InsightStatusSchema, t.Unknown()])),
    InsightTimeRange: t.Optional(InsightTimeRangeSchema),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    SsmOpsItemId: t.Optional(t.Intersect([SsmOpsItemIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([InsightDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a reactive insight. This object is returned by <code>ListInsights</code>. ',
  },
)

export const DescribeInsightResponseSchema = t.Object({
  ProactiveInsight: t.Optional(t.Intersect([ProactiveInsightSchema, t.Unknown()])),
  ReactiveInsight: t.Optional(t.Intersect([ReactiveInsightSchema, t.Unknown()])),
})

export const DescribeOrganizationHealthResponseSchema = t.Object({
  OpenReactiveInsights: t.Intersect([NumOpenReactiveInsightsSchema, t.Unknown()]),
  OpenProactiveInsights: t.Intersect([NumOpenProactiveInsightsSchema, t.Unknown()]),
  MetricsAnalyzed: t.Intersect([NumMetricsAnalyzedSchema, t.Unknown()]),
  ResourceHours: t.Intersect([ResourceHoursSchema, t.Unknown()]),
})

export const AwsAccountIdSchema = t.String({ pattern: '^\\d{12}$', minLength: 12, maxLength: 12 })

export const OrganizationalUnitIdSchema = t.String({
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  maxLength: 68,
})

export const DescribeOrganizationOverviewResponseSchema = t.Object({
  ReactiveInsights: t.Intersect([NumReactiveInsightsSchema, t.Unknown()]),
  ProactiveInsights: t.Intersect([NumProactiveInsightsSchema, t.Unknown()]),
})

export const InsightHealthSchema = t.Object(
  {
    OpenProactiveInsights: t.Optional(t.Intersect([NumOpenProactiveInsightsSchema, t.Unknown()])),
    OpenReactiveInsights: t.Optional(t.Intersect([NumOpenReactiveInsightsSchema, t.Unknown()])),
    MeanTimeToRecoverInMilliseconds: t.Optional(
      t.Intersect([MeanTimeToRecoverInMillisecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
  },
)

export const CloudFormationHealthSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    Insight: t.Optional(t.Intersect([InsightHealthSchema, t.Unknown()])),
    AnalyzedResourceCount: t.Optional(t.Intersect([AnalyzedResourceCountSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack. ',
  },
)

export const CloudFormationHealthsSchema = t.Array(CloudFormationHealthSchema)

export const ServiceNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ServiceInsightHealthSchema = t.Object(
  {
    OpenProactiveInsights: t.Optional(t.Intersect([NumOpenProactiveInsightsSchema, t.Unknown()])),
    OpenReactiveInsights: t.Optional(t.Intersect([NumOpenReactiveInsightsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the number of open proactive and reactive insights in an analyzed Amazon Web Services service.',
  },
)

export const ServiceHealthSchema = t.Object(
  {
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    Insight: t.Optional(t.Intersect([ServiceInsightHealthSchema, t.Unknown()])),
    AnalyzedResourceCount: t.Optional(t.Intersect([AnalyzedResourceCountSchema, t.Unknown()])),
  },
  { description: 'Represents the health of an Amazon Web Services service.' },
)

export const ServiceHealthsSchema = t.Array(ServiceHealthSchema)

export const AccountInsightHealthSchema = t.Object(
  {
    OpenProactiveInsights: t.Optional(t.Intersect([NumOpenProactiveInsightsSchema, t.Unknown()])),
    OpenReactiveInsights: t.Optional(t.Intersect([NumOpenReactiveInsightsSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
  },
)

export const AccountHealthSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    Insight: t.Optional(t.Intersect([AccountInsightHealthSchema, t.Unknown()])),
  },
  {
    description:
      ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
  },
)

export const AccountHealthsSchema = t.Array(AccountHealthSchema)

export const UuidNextTokenSchema = t.String({
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const TagHealthSchema = t.Object(
  {
    AppBoundaryKey: t.Optional(t.Intersect([AppBoundaryKeySchema, t.Unknown()])),
    TagValue: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    Insight: t.Optional(t.Intersect([InsightHealthSchema, t.Unknown()])),
    AnalyzedResourceCount: t.Optional(t.Intersect([AnalyzedResourceCountSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services tag <i>key</i>. ',
  },
)

export const TagHealthsSchema = t.Array(TagHealthSchema)

export const DescribeOrganizationResourceCollectionHealthResponseSchema = t.Object({
  CloudFormation: t.Optional(t.Intersect([CloudFormationHealthsSchema, t.Unknown()])),
  Service: t.Optional(t.Intersect([ServiceHealthsSchema, t.Unknown()])),
  Account: t.Optional(t.Intersect([AccountHealthsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagHealthsSchema, t.Unknown()])),
})

export const DescribeResourceCollectionHealthResponseSchema = t.Object({
  CloudFormation: t.Optional(t.Intersect([CloudFormationHealthsSchema, t.Unknown()])),
  Service: t.Optional(t.Intersect([ServiceHealthsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagHealthsSchema, t.Unknown()])),
})

export const OptInStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
  default: undefined,
})

export const OpsCenterIntegrationSchema = t.Object(
  { OptInStatus: t.Optional(t.Intersect([OptInStatusSchema, t.Unknown()])) },
  {
    description:
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
  },
)

export const LogsAnomalyDetectionIntegrationSchema = t.Object(
  { OptInStatus: t.Optional(t.Intersect([OptInStatusSchema, t.Unknown()])) },
  {
    description:
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. ',
  },
)

export const ServiceIntegrationConfigSchema = t.Object(
  {
    OpsCenter: t.Optional(t.Intersect([OpsCenterIntegrationSchema, t.Unknown()])),
    LogsAnomalyDetection: t.Optional(
      t.Intersect([LogsAnomalyDetectionIntegrationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Information about the integration of DevOps Guru with another Amazon Web Services service, such as Amazon Web Services Systems Manager. ',
  },
)

export const DescribeServiceIntegrationResponseSchema = t.Object({
  ServiceIntegration: t.Optional(ServiceIntegrationConfigSchema),
})

export const CostEstimationStackNamesSchema = t.Array(StackNameSchema, { minItems: 1, maxItems: 1 })

export const CloudFormationCostEstimationResourceCollectionFilterSchema = t.Object(
  { StackNames: t.Optional(t.Intersect([CostEstimationStackNamesSchema, t.Unknown()])) },
  {
    description:
      'Information about an Amazon Web Services CloudFormation stack used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of stacks you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
  },
)

export const CostEstimationTagValuesSchema = t.Array(TagValueSchema, { minItems: 1, maxItems: 1 })

export const TagCostEstimationResourceCollectionFilterSchema = t.Object(
  {
    AppBoundaryKey: t.Intersect([AppBoundaryKeySchema, t.Unknown()]),
    TagValues: t.Intersect([CostEstimationTagValuesSchema, t.Unknown()]),
  },
  {
    description:
      'Information about a collection of Amazon Web Services resources that are identified by an Amazon Web Services tag. This collection of resources is used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of tags you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the tag. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
  },
)

export const TagCostEstimationResourceCollectionFiltersSchema = t.Array(
  TagCostEstimationResourceCollectionFilterSchema,
)

export const CostEstimationResourceCollectionFilterSchema = t.Object(
  {
    CloudFormation: t.Optional(
      t.Intersect([CloudFormationCostEstimationResourceCollectionFilterSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagCostEstimationResourceCollectionFiltersSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
  },
)

export const CostEstimationStatusSchema = t.UnionEnum(['ONGOING', 'COMPLETED'], {
  default: undefined,
})

export const CostEstimationServiceResourceStateSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const CostEstimationServiceResourceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const CostSchema = t.Number({ format: 'double' })

export const ServiceResourceCostSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CostEstimationServiceResourceStateSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([CostEstimationServiceResourceCountSchema, t.Unknown()])),
    UnitCost: t.Optional(t.Intersect([CostSchema, t.Unknown()])),
    Cost: t.Optional(t.Intersect([CostSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about the estimated monthly cost to analyze an Amazon Web Services resource. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
  },
)

export const ServiceResourceCostsSchema = t.Array(ServiceResourceCostSchema)

export const CostEstimationTimeRangeSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The time range of a cost estimation.' },
)

export const GetCostEstimationResponseSchema = t.Object({
  ResourceCollection: t.Optional(
    t.Intersect([CostEstimationResourceCollectionFilterSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([CostEstimationStatusSchema, t.Unknown()])),
  Costs: t.Optional(t.Intersect([ServiceResourceCostsSchema, t.Unknown()])),
  TimeRange: t.Optional(t.Intersect([CostEstimationTimeRangeSchema, t.Unknown()])),
  TotalCost: t.Optional(t.Intersect([CostSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const CloudFormationCollectionFilterSchema = t.Object(
  { StackNames: t.Optional(t.Intersect([StackNamesSchema, t.Unknown()])) },
  {
    description:
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
  },
)

export const TagCollectionFilterSchema = t.Object(
  {
    AppBoundaryKey: t.Intersect([AppBoundaryKeySchema, t.Unknown()]),
    TagValues: t.Intersect([TagValuesSchema, t.Unknown()]),
  },
  {
    description:
      'A collection of Amazon Web Services tags used to filter insights. This is used to return insights generated from only resources that contain the tags in the tag collection.',
  },
)

export const TagCollectionFiltersSchema = t.Array(TagCollectionFilterSchema)

export const ResourceCollectionFilterSchema = t.Object(
  {
    CloudFormation: t.Optional(t.Intersect([CloudFormationCollectionFilterSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagCollectionFiltersSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a filter used to specify which Amazon Web Services resources are analyzed for anomalous behavior by DevOps Guru. ',
  },
)

export const GetResourceCollectionResponseSchema = t.Object({
  ResourceCollection: t.Optional(t.Intersect([ResourceCollectionFilterSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const ProactiveAnomalySummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AnomalyIdSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([AnomalySeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AnomalyStatusSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AnomalyTimeRange: t.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: t.Optional(
      t.Intersect([AnomalyReportedTimeRangeSchema, t.Unknown()]),
    ),
    PredictionTimeRange: t.Optional(PredictionTimeRangeSchema),
    SourceDetails: t.Optional(t.Intersect([AnomalySourceDetailsSchema, t.Unknown()])),
    AssociatedInsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    Limit: t.Optional(t.Intersect([AnomalyLimitSchema, t.Unknown()])),
    SourceMetadata: t.Optional(t.Intersect([AnomalySourceMetadataSchema, t.Unknown()])),
    AnomalyResources: t.Optional(t.Intersect([AnomalyResourcesSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AnomalyDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a proactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
  },
)

export const ProactiveAnomaliesSchema = t.Array(ProactiveAnomalySummarySchema)

export const ReactiveAnomalySummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AnomalyIdSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([AnomalySeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AnomalyStatusSchema, t.Unknown()])),
    AnomalyTimeRange: t.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: t.Optional(
      t.Intersect([AnomalyReportedTimeRangeSchema, t.Unknown()]),
    ),
    SourceDetails: t.Optional(t.Intersect([AnomalySourceDetailsSchema, t.Unknown()])),
    AssociatedInsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    Type: t.Optional(t.Intersect([AnomalyTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AnomalyNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AnomalyDescriptionSchema, t.Unknown()])),
    CausalAnomalyId: t.Optional(t.Intersect([AnomalyIdSchema, t.Unknown()])),
    AnomalyResources: t.Optional(t.Intersect([AnomalyResourcesSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a reactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
  },
)

export const ReactiveAnomaliesSchema = t.Array(ReactiveAnomalySummarySchema)

export const ListAnomaliesForInsightResponseSchema = t.Object({
  ProactiveAnomalies: t.Optional(t.Intersect([ProactiveAnomaliesSchema, t.Unknown()])),
  ReactiveAnomalies: t.Optional(t.Intersect([ReactiveAnomaliesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const ServiceNamesSchema = t.Array(ServiceNameSchema)

export const ServiceCollectionSchema = t.Object(
  { ServiceNames: t.Optional(t.Intersect([ServiceNamesSchema, t.Unknown()])) },
  { description: 'A collection of the names of Amazon Web Services services.' },
)

export const LogGroupNameSchema = t.String({ minLength: 1, maxLength: 512 })

export const NumberOfLogLinesScannedSchema = t.Integer({ maximum: 9007199254740991 })

export const LogStreamNameSchema = t.String({ minLength: 1, maxLength: 512 })

export const LogAnomalyTypeSchema = t.UnionEnum(
  [
    'KEYWORD',
    'KEYWORD_TOKEN',
    'FORMAT',
    'HTTP_CODE',
    'BLOCK_FORMAT',
    'NUMERICAL_POINT',
    'NUMERICAL_NAN',
    'NEW_FIELD_NAME',
  ],
  { default: undefined },
)

export const LogAnomalyTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const LogEventIdSchema = t.String({ minLength: 1, maxLength: 512 })

export const ExplanationSchema = t.String({ minLength: 1, maxLength: 2048 })

export const NumberOfLogLinesOccurrencesSchema = t.Integer({ maximum: 9007199254740991 })

export const LogAnomalyClassSchema = t.Object(
  {
    LogStreamName: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
    LogAnomalyType: t.Optional(t.Intersect([LogAnomalyTypeSchema, t.Unknown()])),
    LogAnomalyToken: t.Optional(t.Intersect([LogAnomalyTokenSchema, t.Unknown()])),
    LogEventId: t.Optional(t.Intersect([LogEventIdSchema, t.Unknown()])),
    Explanation: t.Optional(t.Intersect([ExplanationSchema, t.Unknown()])),
    NumberOfLogLinesOccurrences: t.Optional(
      t.Intersect([NumberOfLogLinesOccurrencesSchema, t.Unknown()]),
    ),
    LogEventTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: ' Information about an anomalous log event found within a log group. ' },
)

export const LogAnomalyClassesSchema = t.Array(LogAnomalyClassSchema, { minItems: 0, maxItems: 10 })

export const LogAnomalyShowcaseSchema = t.Object(
  { LogAnomalyClasses: t.Optional(t.Intersect([LogAnomalyClassesSchema, t.Unknown()])) },
  { description: ' A cluster of similar anomalous log events found within a log group. ' },
)

export const LogAnomalyShowcasesSchema = t.Array(LogAnomalyShowcaseSchema, {
  minItems: 0,
  maxItems: 20,
})

export const AnomalousLogGroupSchema = t.Object(
  {
    LogGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    ImpactStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ImpactEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NumberOfLogLinesScanned: t.Optional(t.Intersect([NumberOfLogLinesScannedSchema, t.Unknown()])),
    LogAnomalyShowcases: t.Optional(t.Intersect([LogAnomalyShowcasesSchema, t.Unknown()])),
  },
  {
    description:
      ' An Amazon CloudWatch log group that contains log anomalies and is used to generate an insight. ',
  },
)

export const AnomalousLogGroupsSchema = t.Array(AnomalousLogGroupSchema)

export const ListAnomalousLogGroupsResponseSchema = t.Object({
  InsightId: t.Intersect([InsightIdSchema, t.Unknown()]),
  AnomalousLogGroups: t.Intersect([AnomalousLogGroupsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const EventIdSchema = t.String()

export const EventSourceSchema = t.String({
  pattern: '^[a-z]+[a-z0-9]*\\.amazonaws\\.com|aws\\.events$',
  minLength: 10,
  maxLength: 50,
})

export const EventNameSchema = t.String({ minLength: 0, maxLength: 50 })

export const EventDataSourceSchema = t.UnionEnum(['AWS_CLOUD_TRAIL', 'AWS_CODE_DEPLOY'], {
  default: undefined,
})

export const EventClassSchema = t.UnionEnum(
  ['INFRASTRUCTURE', 'DEPLOYMENT', 'SECURITY_CHANGE', 'CONFIG_CHANGE', 'SCHEMA_CHANGE'],
  { default: undefined },
)

export const EventResourceTypeSchema = t.String({ pattern: '^.*$', minLength: 0, maxLength: 2048 })

export const EventResourceNameSchema = t.String({ pattern: '^.*$', minLength: 0, maxLength: 2048 })

export const EventResourceArnSchema = t.String({
  pattern: '^arn:aws[-a-z]*:[a-z0-9-]*:[a-z0-9-]*:\\d{12}:.*$',
  minLength: 36,
  maxLength: 2048,
})

export const EventResourceSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([EventResourceTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EventResourceNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([EventResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      ' The Amazon Web Services resource that emitted an event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  },
)

export const EventResourcesSchema = t.Array(EventResourceSchema)

export const EventSchema = t.Object(
  {
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    Id: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
    Time: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EventSource: t.Optional(t.Intersect([EventSourceSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EventNameSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([EventDataSourceSchema, t.Unknown()])),
    EventClass: t.Optional(t.Intersect([EventClassSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([EventResourcesSchema, t.Unknown()])),
  },
  {
    description:
      ' An Amazon Web Services resource event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  },
)

export const EventsSchema = t.Array(EventSchema)

export const ListEventsResponseSchema = t.Object({
  Events: t.Intersect([EventsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const EventTimeRangeSchema = t.Object(
  {
    FromTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ToTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      ' The time range during which an Amazon Web Services event occurred. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  },
)

export const ResourceArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const AssociatedResourceArnsSchema = t.Array(ResourceArnSchema)

export const ProactiveInsightSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InsightNameSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([InsightSeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InsightStatusSchema, t.Unknown()])),
    InsightTimeRange: t.Optional(InsightTimeRangeSchema),
    PredictionTimeRange: t.Optional(PredictionTimeRangeSchema),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    ServiceCollection: t.Optional(t.Intersect([ServiceCollectionSchema, t.Unknown()])),
    AssociatedResourceArns: t.Optional(t.Intersect([AssociatedResourceArnsSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a proactive insight. This object is returned by <code>DescribeInsight.</code> ',
  },
)

export const ProactiveInsightsSchema = t.Array(ProactiveInsightSummarySchema)

export const ReactiveInsightSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InsightNameSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([InsightSeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InsightStatusSchema, t.Unknown()])),
    InsightTimeRange: t.Optional(InsightTimeRangeSchema),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    ServiceCollection: t.Optional(t.Intersect([ServiceCollectionSchema, t.Unknown()])),
    AssociatedResourceArns: t.Optional(t.Intersect([AssociatedResourceArnsSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a reactive insight. This object is returned by <code>DescribeInsight.</code> ',
  },
)

export const ReactiveInsightsSchema = t.Array(ReactiveInsightSummarySchema)

export const ListInsightsResponseSchema = t.Object({
  ProactiveInsights: t.Optional(t.Intersect([ProactiveInsightsSchema, t.Unknown()])),
  ReactiveInsights: t.Optional(t.Intersect([ReactiveInsightsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const InsightTypeSchema = t.UnionEnum(['REACTIVE', 'PROACTIVE'], { default: undefined })

export const ListInsightsOngoingStatusFilterSchema = t.Object(
  { Type: t.Intersect([InsightTypeSchema, t.Unknown()]) },
  { description: ' Used to filter for insights that have the status <code>ONGOING</code>. ' },
)

export const EndTimeRangeSchema = t.Object(
  {
    FromTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ToTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' A range of time that specifies when anomalous behavior in an anomaly or insight ended. ',
  },
)

export const ListInsightsClosedStatusFilterSchema = t.Object(
  {
    Type: t.Intersect([InsightTypeSchema, t.Unknown()]),
    EndTimeRange: t.Intersect([EndTimeRangeSchema, t.Unknown()]),
  },
  { description: ' Used to filter for insights that have the status <code>CLOSED</code>. ' },
)

export const StartTimeRangeSchema = t.Object(
  {
    FromTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ToTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' A time range used to specify when the behavior of an insight or anomaly started. ',
  },
)

export const ListInsightsAnyStatusFilterSchema = t.Object(
  {
    Type: t.Intersect([InsightTypeSchema, t.Unknown()]),
    StartTimeRange: t.Intersect([StartTimeRangeSchema, t.Unknown()]),
  },
  { description: ' Used to filter for insights that have any status. ' },
)

export const MonitoredResourceNameSchema = t.String({
  pattern: '[\\.\\-_\\/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export const ResourcePermissionSchema = t.UnionEnum(['FULL_PERMISSION', 'MISSING_PERMISSION'], {
  default: undefined,
})

export const MonitoredResourceIdentifierSchema = t.Object(
  {
    MonitoredResourceName: t.Optional(t.Intersect([MonitoredResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ResourcePermission: t.Optional(t.Intersect([ResourcePermissionSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
  },
  {
    description:
      ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
  },
)

export const MonitoredResourceIdentifiersSchema = t.Array(MonitoredResourceIdentifierSchema)

export const ListMonitoredResourcesResponseSchema = t.Object({
  MonitoredResourceIdentifiers: t.Intersect([MonitoredResourceIdentifiersSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const ResourceTypeFilterSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ResourceTypeFiltersSchema = t.Array(ResourceTypeFilterSchema)

export const NotificationChannelConfigSchema = t.Object(
  {
    Sns: t.Intersect([SnsChannelConfigSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([NotificationFilterConfigSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
  },
)

export const NotificationChannelSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([NotificationChannelIdSchema, t.Unknown()])),
    Config: t.Optional(t.Intersect([NotificationChannelConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p> Information about a notification channel. A notification channel is used to notify you when DevOps Guru creates an insight. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
  },
)

export const ChannelsSchema = t.Array(NotificationChannelSchema)

export const ListNotificationChannelsResponseSchema = t.Object({
  Channels: t.Optional(t.Intersect([ChannelsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const ProactiveOrganizationInsightSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    OrganizationalUnitId: t.Optional(t.Intersect([OrganizationalUnitIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InsightNameSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([InsightSeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InsightStatusSchema, t.Unknown()])),
    InsightTimeRange: t.Optional(InsightTimeRangeSchema),
    PredictionTimeRange: t.Optional(PredictionTimeRangeSchema),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    ServiceCollection: t.Optional(ServiceCollectionSchema),
  },
  {
    description:
      'Details about a proactive insight. This object is returned by <code>DescribeInsight</code>.',
  },
)

export const ProactiveOrganizationInsightsSchema = t.Array(
  ProactiveOrganizationInsightSummarySchema,
)

export const ReactiveOrganizationInsightSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    OrganizationalUnitId: t.Optional(t.Intersect([OrganizationalUnitIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InsightNameSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([InsightSeveritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InsightStatusSchema, t.Unknown()])),
    InsightTimeRange: t.Optional(InsightTimeRangeSchema),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    ServiceCollection: t.Optional(ServiceCollectionSchema),
  },
  {
    description:
      'Information about a reactive insight. This object is returned by <code>DescribeInsight</code>.',
  },
)

export const ReactiveOrganizationInsightsSchema = t.Array(ReactiveOrganizationInsightSummarySchema)

export const ListOrganizationInsightsResponseSchema = t.Object({
  ProactiveInsights: t.Optional(t.Intersect([ProactiveOrganizationInsightsSchema, t.Unknown()])),
  ReactiveInsights: t.Optional(t.Intersect([ReactiveOrganizationInsightsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const RecommendationDescriptionSchema = t.String()

export const RecommendationLinkSchema = t.String()

export const RecommendationNameSchema = t.String()

export const RecommendationReasonSchema = t.String()

export const RecommendationRelatedEventNameSchema = t.String()

export const RecommendationRelatedEventResourceNameSchema = t.String()

export const RecommendationRelatedEventResourceTypeSchema = t.String()

export const RecommendationRelatedEventResourceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([RecommendationRelatedEventResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RecommendationRelatedEventResourceTypeSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about an Amazon Web Services resource that emitted and event that is related to a recommendation in an insight. ',
  },
)

export const RecommendationRelatedEventResourcesSchema = t.Array(
  RecommendationRelatedEventResourceSchema,
)

export const RecommendationRelatedEventSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([RecommendationRelatedEventNameSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([RecommendationRelatedEventResourcesSchema, t.Unknown()])),
  },
  { description: ' Information about an event that is related to a recommendation. ' },
)

export const RecommendationRelatedEventsSchema = t.Array(RecommendationRelatedEventSchema)

export const RecommendationRelatedAnomalyResourceNameSchema = t.String()

export const RecommendationRelatedAnomalyResourceTypeSchema = t.String()

export const RecommendationRelatedAnomalyResourceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([RecommendationRelatedAnomalyResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RecommendationRelatedAnomalyResourceTypeSchema, t.Unknown()])),
  },
  {
    description: ' Information about a resource in which DevOps Guru detected anomalous behavior. ',
  },
)

export const RecommendationRelatedAnomalyResourcesSchema = t.Array(
  RecommendationRelatedAnomalyResourceSchema,
)

export const RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema = t.String()

export const RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema = t.String()

export const RecommendationRelatedCloudWatchMetricsSourceDetailSchema = t.Object(
  {
    MetricName: t.Optional(
      t.Intersect([RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema, t.Unknown()]),
    ),
    Namespace: t.Optional(
      t.Intersect([RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Information about an Amazon CloudWatch metric that is analyzed by DevOps Guru. It is one of many analyzed metrics that are used to generate insights. ',
  },
)

export const RecommendationRelatedCloudWatchMetricsSourceDetailsSchema = t.Array(
  RecommendationRelatedCloudWatchMetricsSourceDetailSchema,
)

export const RecommendationRelatedAnomalySourceDetailSchema = t.Object(
  {
    CloudWatchMetrics: t.Optional(
      t.Intersect([RecommendationRelatedCloudWatchMetricsSourceDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Contains an array of <code>RecommendationRelatedCloudWatchMetricsSourceDetail</code> objects that contain the name and namespace of an Amazon CloudWatch metric. ',
  },
)

export const RelatedAnomalySourceDetailsSchema = t.Array(
  RecommendationRelatedAnomalySourceDetailSchema,
)

export const RecommendationRelatedAnomalySchema = t.Object(
  {
    Resources: t.Optional(t.Intersect([RecommendationRelatedAnomalyResourcesSchema, t.Unknown()])),
    SourceDetails: t.Optional(t.Intersect([RelatedAnomalySourceDetailsSchema, t.Unknown()])),
    AnomalyId: t.Optional(t.Intersect([AnomalyIdSchema, t.Unknown()])),
  },
  { description: ' Information about an anomaly that is related to a recommendation. ' },
)

export const RecommendationRelatedAnomaliesSchema = t.Array(RecommendationRelatedAnomalySchema)

export const RecommendationCategorySchema = t.String()

export const RecommendationSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([RecommendationDescriptionSchema, t.Unknown()])),
    Link: t.Optional(t.Intersect([RecommendationLinkSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([RecommendationNameSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([RecommendationReasonSchema, t.Unknown()])),
    RelatedEvents: t.Optional(t.Intersect([RecommendationRelatedEventsSchema, t.Unknown()])),
    RelatedAnomalies: t.Optional(t.Intersect([RecommendationRelatedAnomaliesSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([RecommendationCategorySchema, t.Unknown()])),
  },
  {
    description:
      ' Recommendation information to help you remediate detected anomalous behavior that generated an insight. ',
  },
)

export const RecommendationsSchema = t.Array(RecommendationSchema, { minItems: 0, maxItems: 10 })

export const ListRecommendationsResponseSchema = t.Object({
  Recommendations: t.Optional(t.Intersect([RecommendationsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const PutFeedbackResponseSchema = t.Object({})

export const RemoveNotificationChannelResponseSchema = t.Object({})

export const SearchInsightsResponseSchema = t.Object({
  ProactiveInsights: t.Optional(t.Intersect([ProactiveInsightsSchema, t.Unknown()])),
  ReactiveInsights: t.Optional(t.Intersect([ReactiveInsightsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const InsightStatusesSchema = t.Array(InsightStatusSchema, { minItems: 0, maxItems: 2 })

export const SearchOrganizationInsightsResponseSchema = t.Object({
  ProactiveInsights: t.Optional(t.Intersect([ProactiveInsightsSchema, t.Unknown()])),
  ReactiveInsights: t.Optional(t.Intersect([ReactiveInsightsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
})

export const StartCostEstimationResponseSchema = t.Object({})

export const UpdateEventSourcesConfigResponseSchema = t.Object({})

export const UpdateResourceCollectionResponseSchema = t.Object({})

export const UpdateStackNamesSchema = t.Array(StackNameSchema, { minItems: 0, maxItems: 100 })

export const UpdateCloudFormationCollectionFilterSchema = t.Object(
  { StackNames: t.Optional(t.Intersect([UpdateStackNamesSchema, t.Unknown()])) },
  {
    description:
      ' Contains the names of Amazon Web Services CloudFormation stacks used to update a collection of stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks.',
  },
)

export const UpdateTagValuesSchema = t.Array(TagValueSchema, { minItems: 0, maxItems: 100 })

export const UpdateTagCollectionFilterSchema = t.Object(
  {
    AppBoundaryKey: t.Intersect([AppBoundaryKeySchema, t.Unknown()]),
    TagValues: t.Intersect([UpdateTagValuesSchema, t.Unknown()]),
  },
  {
    description:
      'A new collection of Amazon Web Services resources that are defined by an Amazon Web Services tag or tag <i>key</i>/<i>value</i> pair.',
  },
)

export const UpdateTagCollectionFiltersSchema = t.Array(UpdateTagCollectionFilterSchema)

export const UpdateServiceIntegrationResponseSchema = t.Object({})

export const OpsCenterIntegrationConfigSchema = t.Object(
  { OptInStatus: t.Optional(t.Intersect([OptInStatusSchema, t.Unknown()])) },
  {
    description:
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. You can use this to update the configuration.',
  },
)

export const LogsAnomalyDetectionIntegrationConfigSchema = t.Object(
  { OptInStatus: t.Optional(t.Intersect([OptInStatusSchema, t.Unknown()])) },
  {
    description:
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. You can use this to update the configuration. ',
  },
)

export const AccountIdListSchema = t.Array(AwsAccountIdSchema, { minItems: 0, maxItems: 5 })

export const AddNotificationChannelRequestSchema = t.Object(
  { Config: t.Intersect([NotificationChannelConfigSchema, t.Unknown()]) },
  { title: 'AddNotificationChannelRequest' },
)

export const ClientTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*$',
  minLength: 1,
  maxLength: 100,
})

export const DeleteInsightRequestSchema = t.Object({}, { title: 'DeleteInsightRequest' })

export const DescribeAccountHealthRequestSchema = t.Object(
  {},
  { title: 'DescribeAccountHealthRequest' },
)

export const DescribeAccountOverviewRequestSchema = t.Object(
  {
    FromTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ToTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'DescribeAccountOverviewRequest' },
)

export const DescribeAnomalyRequestSchema = t.Object({}, { title: 'DescribeAnomalyRequest' })

export const DescribeEventSourcesConfigRequestSchema = t.Object(
  {},
  { title: 'DescribeEventSourcesConfigRequest' },
)

export const DescribeFeedbackRequestSchema = t.Object(
  { InsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])) },
  { title: 'DescribeFeedbackRequest' },
)

export const DescribeInsightRequestSchema = t.Object({}, { title: 'DescribeInsightRequest' })

export const OrganizationalUnitIdListSchema = t.Array(OrganizationalUnitIdSchema, {
  minItems: 0,
  maxItems: 5,
})

export const DescribeOrganizationHealthRequestSchema = t.Object(
  {
    AccountIds: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
    OrganizationalUnitIds: t.Optional(t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()])),
  },
  { title: 'DescribeOrganizationHealthRequest' },
)

export const DescribeOrganizationOverviewRequestSchema = t.Object(
  {
    FromTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ToTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AccountIds: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
    OrganizationalUnitIds: t.Optional(t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()])),
  },
  { title: 'DescribeOrganizationOverviewRequest' },
)

export const OrganizationResourceCollectionTypeSchema = t.UnionEnum(
  ['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_ACCOUNT', 'AWS_TAGS'],
  { default: undefined },
)

export const OrganizationResourceCollectionMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 500,
})

export const DescribeOrganizationResourceCollectionHealthRequestSchema = t.Object(
  {
    OrganizationResourceCollectionType: t.Intersect([
      OrganizationResourceCollectionTypeSchema,
      t.Unknown(),
    ]),
    AccountIds: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
    OrganizationalUnitIds: t.Optional(t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([OrganizationResourceCollectionMaxResultsSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeOrganizationResourceCollectionHealthRequest' },
)

export const ResourceCollectionTypeSchema = t.UnionEnum(
  ['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS'],
  { default: undefined },
)

export const DescribeResourceCollectionHealthRequestSchema = t.Object(
  {},
  { title: 'DescribeResourceCollectionHealthRequest' },
)

export const DescribeServiceIntegrationRequestSchema = t.Object(
  {},
  { title: 'DescribeServiceIntegrationRequest' },
)

export const GetCostEstimationRequestSchema = t.Object({}, { title: 'GetCostEstimationRequest' })

export const GetResourceCollectionRequestSchema = t.Object(
  {},
  { title: 'GetResourceCollectionRequest' },
)

export const ListAnomaliesForInsightFiltersSchema = t.Object(
  { ServiceCollection: t.Optional(ServiceCollectionSchema) },
  { description: ' Specifies one or more service names that are used to list anomalies. ' },
)

export const ListAnomaliesForInsightMaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListAnomaliesForInsightRequestSchema = t.Object(
  {
    StartTimeRange: t.Optional(t.Intersect([StartTimeRangeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListAnomaliesForInsightMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([ListAnomaliesForInsightFiltersSchema, t.Unknown()])),
  },
  { title: 'ListAnomaliesForInsightRequest' },
)

export const ListAnomalousLogGroupsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListAnomalousLogGroupsRequestSchema = t.Object(
  {
    InsightId: t.Intersect([InsightIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListAnomalousLogGroupsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAnomalousLogGroupsRequest' },
)

export const ListEventsFiltersSchema = t.Object(
  {
    InsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    EventTimeRange: t.Optional(t.Intersect([EventTimeRangeSchema, t.Unknown()])),
    EventClass: t.Optional(t.Intersect([EventClassSchema, t.Unknown()])),
    EventSource: t.Optional(t.Intersect([EventSourceSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([EventDataSourceSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
  },
  {
    description:
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
  },
)

export const ListEventsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListEventsRequestSchema = t.Object(
  {
    Filters: t.Intersect([ListEventsFiltersSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListEventsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
  },
  { title: 'ListEventsRequest' },
)

export const ListInsightsAccountIdListSchema = t.Array(AwsAccountIdSchema, {
  minItems: 0,
  maxItems: 1,
})

export const ListInsightsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListInsightsOrganizationalUnitIdListSchema = t.Array(OrganizationalUnitIdSchema, {
  minItems: 0,
  maxItems: 1,
})

export const ListInsightsStatusFilterSchema = t.Object(
  {
    Ongoing: t.Optional(t.Intersect([ListInsightsOngoingStatusFilterSchema, t.Unknown()])),
    Closed: t.Optional(t.Intersect([ListInsightsClosedStatusFilterSchema, t.Unknown()])),
    Any: t.Optional(t.Intersect([ListInsightsAnyStatusFilterSchema, t.Unknown()])),
  },
  {
    description:
      ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
  },
)

export const ListInsightsRequestSchema = t.Object(
  {
    StatusFilter: t.Intersect([ListInsightsStatusFilterSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListInsightsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListInsightsRequest' },
)

export const ListMonitoredResourcesFiltersSchema = t.Object(
  {
    ResourcePermission: t.Intersect([ResourcePermissionSchema, t.Unknown()]),
    ResourceTypeFilters: t.Intersect([ResourceTypeFiltersSchema, t.Unknown()]),
  },
  {
    description:
      ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
  },
)

export const ListMonitoredResourcesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListMonitoredResourcesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ListMonitoredResourcesFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListMonitoredResourcesMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListMonitoredResourcesRequest' },
)

export const ListNotificationChannelsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])) },
  { title: 'ListNotificationChannelsRequest' },
)

export const ListOrganizationInsightsRequestSchema = t.Object(
  {
    StatusFilter: ListInsightsStatusFilterSchema,
    MaxResults: t.Optional(t.Intersect([ListInsightsMaxResultsSchema, t.Unknown()])),
    AccountIds: t.Optional(t.Intersect([ListInsightsAccountIdListSchema, t.Unknown()])),
    OrganizationalUnitIds: t.Optional(
      t.Intersect([ListInsightsOrganizationalUnitIdListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListOrganizationInsightsRequest' },
)

export const LocaleSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ListRecommendationsRequestSchema = t.Object(
  {
    InsightId: t.Intersect([InsightIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
  },
  { title: 'ListRecommendationsRequest' },
)

export const PerformanceInsightsMetricFilterKeySchema = t.String()

export const PutFeedbackRequestSchema = t.Object(
  { InsightFeedback: t.Optional(t.Intersect([InsightFeedbackSchema, t.Unknown()])) },
  { title: 'PutFeedbackRequest' },
)

export const RemoveNotificationChannelRequestSchema = t.Object(
  {},
  { title: 'RemoveNotificationChannelRequest' },
)

export const SearchInsightsAccountIdListSchema = t.Array(AwsAccountIdSchema, {
  minItems: 1,
  maxItems: 1,
})

export const SearchInsightsFiltersSchema = t.Object(
  {
    Severities: t.Optional(t.Intersect([InsightSeveritiesSchema, t.Unknown()])),
    Statuses: t.Optional(t.Intersect([InsightStatusesSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    ServiceCollection: t.Optional(t.Intersect([ServiceCollectionSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
  },
)

export const SearchInsightsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SearchInsightsRequestSchema = t.Object(
  {
    StartTimeRange: t.Intersect([StartTimeRangeSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([SearchInsightsFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([SearchInsightsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
    Type: t.Intersect([InsightTypeSchema, t.Unknown()]),
  },
  { title: 'SearchInsightsRequest' },
)

export const SearchOrganizationInsightsFiltersSchema = t.Object(
  {
    Severities: t.Optional(t.Intersect([InsightSeveritiesSchema, t.Unknown()])),
    Statuses: t.Optional(t.Intersect([InsightStatusesSchema, t.Unknown()])),
    ResourceCollection: t.Optional(ResourceCollectionSchema),
    ServiceCollection: t.Optional(ServiceCollectionSchema),
  },
  {
    description:
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
  },
)

export const SearchOrganizationInsightsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SearchOrganizationInsightsRequestSchema = t.Object(
  {
    AccountIds: t.Intersect([SearchInsightsAccountIdListSchema, t.Unknown()]),
    StartTimeRange: StartTimeRangeSchema,
    Filters: t.Optional(t.Intersect([SearchOrganizationInsightsFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([SearchOrganizationInsightsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([UuidNextTokenSchema, t.Unknown()])),
    Type: t.Intersect([InsightTypeSchema, t.Unknown()]),
  },
  { title: 'SearchOrganizationInsightsRequest' },
)

export const StartCostEstimationRequestSchema = t.Object(
  {
    ResourceCollection: t.Intersect([CostEstimationResourceCollectionFilterSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'StartCostEstimationRequest' },
)

export const UpdateEventSourcesConfigRequestSchema = t.Object(
  { EventSources: t.Optional(t.Intersect([EventSourcesConfigSchema, t.Unknown()])) },
  { title: 'UpdateEventSourcesConfigRequest' },
)

export const UpdateResourceCollectionActionSchema = t.UnionEnum(['ADD', 'REMOVE'], {
  default: undefined,
})

export const UpdateResourceCollectionFilterSchema = t.Object(
  {
    CloudFormation: t.Optional(
      t.Intersect([UpdateCloudFormationCollectionFilterSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([UpdateTagCollectionFiltersSchema, t.Unknown()])),
  },
  {
    description:
      ' Contains information used to update a collection of Amazon Web Services resources. ',
  },
)

export const UpdateResourceCollectionRequestSchema = t.Object(
  {
    Action: t.Intersect([UpdateResourceCollectionActionSchema, t.Unknown()]),
    ResourceCollection: UpdateResourceCollectionFilterSchema,
  },
  { title: 'UpdateResourceCollectionRequest' },
)

export const UpdateServiceIntegrationConfigSchema = t.Object(
  {
    OpsCenter: t.Optional(OpsCenterIntegrationConfigSchema),
    LogsAnomalyDetection: t.Optional(
      t.Intersect([LogsAnomalyDetectionIntegrationConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
  },
)

export const UpdateServiceIntegrationRequestSchema = t.Object(
  { ServiceIntegration: t.Intersect([UpdateServiceIntegrationConfigSchema, t.Unknown()]) },
  { title: 'UpdateServiceIntegrationRequest' },
)
