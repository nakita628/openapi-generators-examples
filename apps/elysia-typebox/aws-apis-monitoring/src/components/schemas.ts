import { t } from 'elysia'

export const AlarmNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const ResourceNotFoundSchema = t.Unknown()

export const DeleteAnomalyDetectorOutputSchema = t.Object({})

export const DimensionNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const DimensionValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DimensionSchema = t.Object(
  {
    Name: t.Intersect([DimensionNameSchema, t.Unknown()]),
    Value: t.Intersect([DimensionValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A dimension is a name/value pair that is part of the identity of a metric. Because dimensions are part of the unique identifier for a metric, whenever you add a unique name/value pair to one of your metrics, you are creating a new variation of that metric. For example, many Amazon EC2 metrics publish <code>InstanceId</code> as a dimension name, and the actual instance ID as the value for that dimension.</p> <p>You can assign up to 30 dimensions to a metric.</p>',
  },
)

export const NamespaceSchema = t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 })

export const MetricNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const DimensionsSchema = t.Array(DimensionSchema, { maxItems: 30 })

export const AnomalyDetectorMetricStatSchema = t.String({
  pattern:
    '(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)',
  maxLength: 50,
})

export const MetricIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const MetricSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
  },
  { description: 'Represents a specific metric.' },
)

export const PeriodSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const StatSchema = t.String()

export const StandardUnitSchema = t.UnionEnum(
  [
    'Seconds',
    'Microseconds',
    'Milliseconds',
    'Bytes',
    'Kilobytes',
    'Megabytes',
    'Gigabytes',
    'Terabytes',
    'Bits',
    'Kilobits',
    'Megabits',
    'Gigabits',
    'Terabits',
    'Percent',
    'Count',
    'Bytes/Second',
    'Kilobytes/Second',
    'Megabytes/Second',
    'Gigabytes/Second',
    'Terabytes/Second',
    'Bits/Second',
    'Kilobits/Second',
    'Megabits/Second',
    'Gigabits/Second',
    'Terabits/Second',
    'Count/Second',
    'None',
  ],
  { default: undefined },
)

export const MetricStatSchema = t.Object(
  {
    Metric: t.Intersect([MetricSchema, t.Unknown()]),
    Period: t.Intersect([PeriodSchema, t.Unknown()]),
    Stat: t.Intersect([StatSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
  },
  {
    description:
      'This structure defines the metric to be returned, along with the statistics, period, and units.',
  },
)

export const MetricExpressionSchema = t.String({ minLength: 1, maxLength: 2048 })

export const MetricLabelSchema = t.String()

export const ReturnDataSchema = t.Boolean()

export const AccountIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const MetricDataQuerySchema = t.Object(
  {
    Id: t.Intersect([MetricIdSchema, t.Unknown()]),
    MetricStat: t.Optional(t.Intersect([MetricStatSchema, t.Unknown()])),
    Expression: t.Optional(t.Intersect([MetricExpressionSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([MetricLabelSchema, t.Unknown()])),
    ReturnData: t.Optional(t.Intersect([ReturnDataSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([PeriodSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
  },
)

export const MetricDataQueriesSchema = t.Array(MetricDataQuerySchema)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServiceFaultSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const MissingRequiredParameterExceptionSchema = t.Unknown()

export const InvalidParameterCombinationExceptionSchema = t.Unknown()

export const DeleteDashboardsOutputSchema = t.Object({})

export const DashboardNameSchema = t.String()

export const DashboardNotFoundErrorSchema = t.Unknown()

export const FailureResourceSchema = t.String()

export const ExceptionTypeSchema = t.String()

export const FailureCodeSchema = t.String()

export const FailureDescriptionSchema = t.String()

export const PartialFailureSchema = t.Object(
  {
    FailureResource: t.Optional(t.Intersect([FailureResourceSchema, t.Unknown()])),
    ExceptionType: t.Optional(t.Intersect([ExceptionTypeSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([FailureCodeSchema, t.Unknown()])),
    FailureDescription: t.Optional(t.Intersect([FailureDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'This array is empty if the API operation was successful for all the rules specified in the request. If the operation could not process one of the rules, the following data is returned for each of those rules.',
  },
)

export const BatchFailuresSchema = t.Array(PartialFailureSchema)

export const DeleteInsightRulesOutputSchema = t.Object({
  Failures: t.Optional(t.Intersect([BatchFailuresSchema, t.Unknown()])),
})

export const InsightRuleNameSchema = t.String({
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 128,
})

export const DeleteMetricStreamOutputSchema = t.Object({})

export const AlarmTypeSchema = t.UnionEnum(['CompositeAlarm', 'MetricAlarm'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const HistoryItemTypeSchema = t.UnionEnum(['ConfigurationUpdate', 'StateUpdate', 'Action'], {
  default: undefined,
})

export const HistorySummarySchema = t.String({ minLength: 1, maxLength: 255 })

export const HistoryDataSchema = t.String({ minLength: 1, maxLength: 4095 })

export const AlarmHistoryItemSchema = t.Object(
  {
    AlarmName: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])),
    AlarmType: t.Optional(t.Intersect([AlarmTypeSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    HistoryItemType: t.Optional(t.Intersect([HistoryItemTypeSchema, t.Unknown()])),
    HistorySummary: t.Optional(t.Intersect([HistorySummarySchema, t.Unknown()])),
    HistoryData: t.Optional(t.Intersect([HistoryDataSchema, t.Unknown()])),
  },
  { description: 'Represents the history of a specific alarm.' },
)

export const AlarmHistoryItemsSchema = t.Array(AlarmHistoryItemSchema)

export const NextTokenSchema = t.String()

export const DescribeAlarmHistoryOutputSchema = t.Object({
  AlarmHistoryItems: t.Optional(t.Intersect([AlarmHistoryItemsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InvalidNextTokenSchema = t.Unknown()

export const ActionsEnabledSchema = t.Boolean()

export const ResourceNameSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ResourceListSchema = t.Array(ResourceNameSchema, { maxItems: 5 })

export const AlarmArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const AlarmDescriptionSchema = t.String({ minLength: 0, maxLength: 1024 })

export const AlarmRuleSchema = t.String({ minLength: 1, maxLength: 10240 })

export const StateReasonSchema = t.String({ minLength: 0, maxLength: 1023 })

export const StateReasonDataSchema = t.String({ minLength: 0, maxLength: 4000 })

export const StateValueSchema = t.UnionEnum(['OK', 'ALARM', 'INSUFFICIENT_DATA'], {
  default: undefined,
})

export const ActionsSuppressedBySchema = t.UnionEnum(['WaitPeriod', 'ExtensionPeriod', 'Alarm'], {
  default: undefined,
})

export const ActionsSuppressedReasonSchema = t.String({ minLength: 0, maxLength: 1024 })

export const SuppressorPeriodSchema = t.Integer({ maximum: 9007199254740991 })

export const CompositeAlarmSchema = t.Object(
  {
    ActionsEnabled: t.Optional(t.Intersect([ActionsEnabledSchema, t.Unknown()])),
    AlarmActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    AlarmArn: t.Optional(t.Intersect([AlarmArnSchema, t.Unknown()])),
    AlarmConfigurationUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AlarmDescription: t.Optional(t.Intersect([AlarmDescriptionSchema, t.Unknown()])),
    AlarmName: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])),
    AlarmRule: t.Optional(t.Intersect([AlarmRuleSchema, t.Unknown()])),
    InsufficientDataActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    OKActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
    StateReasonData: t.Optional(t.Intersect([StateReasonDataSchema, t.Unknown()])),
    StateUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StateValue: t.Optional(t.Intersect([StateValueSchema, t.Unknown()])),
    StateTransitionedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ActionsSuppressedBy: t.Optional(t.Intersect([ActionsSuppressedBySchema, t.Unknown()])),
    ActionsSuppressedReason: t.Optional(t.Intersect([ActionsSuppressedReasonSchema, t.Unknown()])),
    ActionsSuppressor: t.Optional(t.Intersect([AlarmArnSchema, t.Unknown()])),
    ActionsSuppressorWaitPeriod: t.Optional(t.Intersect([SuppressorPeriodSchema, t.Unknown()])),
    ActionsSuppressorExtensionPeriod: t.Optional(
      t.Intersect([SuppressorPeriodSchema, t.Unknown()]),
    ),
  },
  { description: 'The details about a composite alarm.' },
)

export const CompositeAlarmsSchema = t.Array(CompositeAlarmSchema)

export const StatisticSchema = t.UnionEnum(
  ['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'],
  { default: undefined },
)

export const ExtendedStatisticSchema = t.String()

export const EvaluationPeriodsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const DatapointsToAlarmSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ThresholdSchema = t.Number({ format: 'double' })

export const ComparisonOperatorSchema = t.UnionEnum(
  [
    'GreaterThanOrEqualToThreshold',
    'GreaterThanThreshold',
    'LessThanThreshold',
    'LessThanOrEqualToThreshold',
    'LessThanLowerOrGreaterThanUpperThreshold',
    'LessThanLowerThreshold',
    'GreaterThanUpperThreshold',
  ],
  { default: undefined },
)

export const TreatMissingDataSchema = t.String({ minLength: 1, maxLength: 255 })

export const EvaluateLowSampleCountPercentileSchema = t.String({ minLength: 1, maxLength: 255 })

export const EvaluationStateSchema = t.Literal('PARTIAL_DATA')

export const MetricAlarmSchema = t.Object(
  {
    AlarmName: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])),
    AlarmArn: t.Optional(t.Intersect([AlarmArnSchema, t.Unknown()])),
    AlarmDescription: t.Optional(t.Intersect([AlarmDescriptionSchema, t.Unknown()])),
    AlarmConfigurationUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ActionsEnabled: t.Optional(t.Intersect([ActionsEnabledSchema, t.Unknown()])),
    OKActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    AlarmActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    InsufficientDataActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    StateValue: t.Optional(t.Intersect([StateValueSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
    StateReasonData: t.Optional(t.Intersect([StateReasonDataSchema, t.Unknown()])),
    StateUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticSchema, t.Unknown()])),
    ExtendedStatistic: t.Optional(t.Intersect([ExtendedStatisticSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([PeriodSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
    EvaluationPeriods: t.Optional(t.Intersect([EvaluationPeriodsSchema, t.Unknown()])),
    DatapointsToAlarm: t.Optional(t.Intersect([DatapointsToAlarmSchema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([ThresholdSchema, t.Unknown()])),
    ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    TreatMissingData: t.Optional(t.Intersect([TreatMissingDataSchema, t.Unknown()])),
    EvaluateLowSampleCountPercentile: t.Optional(
      t.Intersect([EvaluateLowSampleCountPercentileSchema, t.Unknown()]),
    ),
    Metrics: t.Optional(t.Intersect([MetricDataQueriesSchema, t.Unknown()])),
    ThresholdMetricId: t.Optional(t.Intersect([MetricIdSchema, t.Unknown()])),
    EvaluationState: t.Optional(t.Intersect([EvaluationStateSchema, t.Unknown()])),
    StateTransitionedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The details about a metric alarm.' },
)

export const MetricAlarmsSchema = t.Array(MetricAlarmSchema)

export const DescribeAlarmsOutputSchema = t.Object({
  CompositeAlarms: t.Optional(t.Intersect([CompositeAlarmsSchema, t.Unknown()])),
  MetricAlarms: t.Optional(t.Intersect([MetricAlarmsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeAlarmsForMetricOutputSchema = t.Object({
  MetricAlarms: t.Optional(t.Intersect([MetricAlarmsSchema, t.Unknown()])),
})

export const RangeSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies one range of days or times to exclude from use for training an anomaly detection model.',
  },
)

export const AnomalyDetectorExcludedTimeRangesSchema = t.Array(RangeSchema)

export const AnomalyDetectorMetricTimezoneSchema = t.String({ pattern: '.*', maxLength: 50 })

export const AnomalyDetectorConfigurationSchema = t.Object(
  {
    ExcludedTimeRanges: t.Optional(
      t.Intersect([AnomalyDetectorExcludedTimeRangesSchema, t.Unknown()]),
    ),
    MetricTimezone: t.Optional(t.Intersect([AnomalyDetectorMetricTimezoneSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
  },
)

export const AnomalyDetectorStateValueSchema = t.UnionEnum(
  ['PENDING_TRAINING', 'TRAINED_INSUFFICIENT_DATA', 'TRAINED'],
  { default: undefined },
)

export const SingleMetricAnomalyDetectorSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Stat: t.Optional(t.Intersect([AnomalyDetectorMetricStatSchema, t.Unknown()])),
  },
  {
    description:
      'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
  },
)

export const MetricMathAnomalyDetectorSchema = t.Object(
  { MetricDataQueries: t.Optional(t.Intersect([MetricDataQueriesSchema, t.Unknown()])) },
  {
    description:
      'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
  },
)

export const AnomalyDetectorSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Stat: t.Optional(t.Intersect([AnomalyDetectorMetricStatSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([AnomalyDetectorConfigurationSchema, t.Unknown()])),
    StateValue: t.Optional(t.Intersect([AnomalyDetectorStateValueSchema, t.Unknown()])),
    SingleMetricAnomalyDetector: t.Optional(
      t.Intersect([SingleMetricAnomalyDetectorSchema, t.Unknown()]),
    ),
    MetricMathAnomalyDetector: t.Optional(
      t.Intersect([MetricMathAnomalyDetectorSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An anomaly detection model associated with a particular CloudWatch metric, statistic, or metric math expression. You can use the model to display a band of expected, normal values when the metric is graphed.',
  },
)

export const AnomalyDetectorsSchema = t.Array(AnomalyDetectorSchema)

export const DescribeAnomalyDetectorsOutputSchema = t.Object({
  AnomalyDetectors: t.Optional(t.Intersect([AnomalyDetectorsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AnomalyDetectorTypeSchema = t.UnionEnum(['SINGLE_METRIC', 'METRIC_MATH'], {
  default: undefined,
})

export const InsightRuleStateSchema = t.String({
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 32,
})

export const InsightRuleSchemaSchema = t.String()

export const InsightRuleDefinitionSchema = t.String({
  pattern: '[\\x00-\\x7F]+',
  minLength: 1,
  maxLength: 8192,
})

export const InsightRuleIsManagedSchema = t.Boolean()

export const InsightRuleSchema = t.Object(
  {
    Name: t.Intersect([InsightRuleNameSchema, t.Unknown()]),
    State: t.Intersect([InsightRuleStateSchema, t.Unknown()]),
    Schema: t.Intersect([InsightRuleSchemaSchema, t.Unknown()]),
    Definition: t.Intersect([InsightRuleDefinitionSchema, t.Unknown()]),
    ManagedRule: t.Optional(t.Intersect([InsightRuleIsManagedSchema, t.Unknown()])),
  },
  {
    description:
      'This structure contains the definition for a Contributor Insights rule. For more information about this rule, see<a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html"> Using Constributor Insights to analyze high-cardinality data</a> in the <i>Amazon CloudWatch User Guide</i>.',
  },
)

export const InsightRulesSchema = t.Array(InsightRuleSchema)

export const DescribeInsightRulesOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  InsightRules: t.Optional(t.Intersect([InsightRulesSchema, t.Unknown()])),
})

export const DisableInsightRulesOutputSchema = t.Object({
  Failures: t.Optional(t.Intersect([BatchFailuresSchema, t.Unknown()])),
})

export const EnableInsightRulesOutputSchema = t.Object({
  Failures: t.Optional(t.Intersect([BatchFailuresSchema, t.Unknown()])),
})

export const LimitExceededExceptionSchema = t.Unknown()

export const DashboardArnSchema = t.String()

export const DashboardBodySchema = t.String()

export const GetDashboardOutputSchema = t.Object({
  DashboardArn: t.Optional(t.Intersect([DashboardArnSchema, t.Unknown()])),
  DashboardBody: t.Optional(t.Intersect([DashboardBodySchema, t.Unknown()])),
  DashboardName: t.Optional(t.Intersect([DashboardNameSchema, t.Unknown()])),
})

export const InsightRuleContributorKeyLabelSchema = t.String()

export const InsightRuleContributorKeyLabelsSchema = t.Array(InsightRuleContributorKeyLabelSchema)

export const InsightRuleAggregationStatisticSchema = t.String()

export const InsightRuleUnboundDoubleSchema = t.Number({ format: 'double' })

export const InsightRuleUnboundLongSchema = t.Integer({ maximum: 9007199254740991 })

export const InsightRuleContributorKeySchema = t.String()

export const InsightRuleContributorKeysSchema = t.Array(InsightRuleContributorKeySchema)

export const InsightRuleContributorDatapointSchema = t.Object(
  {
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    ApproximateValue: t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()]),
  },
  {
    description:
      '<p>One data point related to one contributor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_InsightRuleContributor.html">InsightRuleContributor</a>.</p>',
  },
)

export const InsightRuleContributorDatapointsSchema = t.Array(InsightRuleContributorDatapointSchema)

export const InsightRuleContributorSchema = t.Object(
  {
    Keys: t.Intersect([InsightRuleContributorKeysSchema, t.Unknown()]),
    ApproximateAggregateValue: t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()]),
    Datapoints: t.Intersect([InsightRuleContributorDatapointsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>One of the unique contributors found by a Contributor Insights rule. If the rule contains multiple keys, then a unique contributor is a unique combination of values from all the keys in the rule.</p> <p>If the rule contains a single key, then each unique contributor is each unique value for this key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  },
)

export const InsightRuleContributorsSchema = t.Array(InsightRuleContributorSchema)

export const InsightRuleMetricDatapointSchema = t.Object(
  {
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    UniqueContributors: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
    MaxContributorValue: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
    SampleCount: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
    Average: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
    Sum: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
    Minimum: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
    Maximum: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>One data point from the metric time series returned in a Contributor Insights rule report.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  },
)

export const InsightRuleMetricDatapointsSchema = t.Array(InsightRuleMetricDatapointSchema)

export const GetInsightRuleReportOutputSchema = t.Object({
  KeyLabels: t.Optional(t.Intersect([InsightRuleContributorKeyLabelsSchema, t.Unknown()])),
  AggregationStatistic: t.Optional(
    t.Intersect([InsightRuleAggregationStatisticSchema, t.Unknown()]),
  ),
  AggregateValue: t.Optional(t.Intersect([InsightRuleUnboundDoubleSchema, t.Unknown()])),
  ApproximateUniqueCount: t.Optional(t.Intersect([InsightRuleUnboundLongSchema, t.Unknown()])),
  Contributors: t.Optional(t.Intersect([InsightRuleContributorsSchema, t.Unknown()])),
  MetricDatapoints: t.Optional(t.Intersect([InsightRuleMetricDatapointsSchema, t.Unknown()])),
})

export const InsightRuleMetricNameSchema = t.String({
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 32,
})

export const TimestampsSchema = t.Array(TimestampSchema)

export const DatapointValueSchema = t.Number({ format: 'double' })

export const DatapointValuesSchema = t.Array(DatapointValueSchema)

export const StatusCodeSchema = t.UnionEnum(
  ['Complete', 'InternalError', 'PartialData', 'Forbidden'],
  { default: undefined },
)

export const MessageDataCodeSchema = t.String()

export const MessageDataValueSchema = t.String()

export const MessageDataSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([MessageDataCodeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([MessageDataValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A message returned by the <code>GetMetricData</code>API, including a code and a description.</p> <p>If a cross-Region <code>GetMetricData</code> operation fails with a code of <code>Forbidden</code> and a value of <code>Authentication too complex to retrieve cross region data</code>, you can correct the problem by running the <code>GetMetricData</code> operation in the same Region where the metric data is.</p>',
  },
)

export const MetricDataResultMessagesSchema = t.Array(MessageDataSchema)

export const MetricDataResultSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([MetricIdSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([MetricLabelSchema, t.Unknown()])),
    Timestamps: t.Optional(t.Intersect([TimestampsSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([DatapointValuesSchema, t.Unknown()])),
    StatusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    Messages: t.Optional(t.Intersect([MetricDataResultMessagesSchema, t.Unknown()])),
  },
  {
    description:
      'A <code>GetMetricData</code> call returns an array of <code>MetricDataResult</code> structures. Each of these structures includes the data points for that metric, along with the timestamps of those data points and other identifying information.',
  },
)

export const MetricDataResultsSchema = t.Array(MetricDataResultSchema)

export const GetMetricDataOutputSchema = t.Object({
  MetricDataResults: t.Optional(t.Intersect([MetricDataResultsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Messages: t.Optional(t.Intersect([MetricDataResultMessagesSchema, t.Unknown()])),
})

export const GetMetricDataLabelTimezoneSchema = t.String()

export const DatapointValueMapSchema = t.Record(t.String(), DatapointValueSchema)

export const DatapointSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SampleCount: t.Optional(t.Intersect([DatapointValueSchema, t.Unknown()])),
    Average: t.Optional(t.Intersect([DatapointValueSchema, t.Unknown()])),
    Sum: t.Optional(t.Intersect([DatapointValueSchema, t.Unknown()])),
    Minimum: t.Optional(t.Intersect([DatapointValueSchema, t.Unknown()])),
    Maximum: t.Optional(t.Intersect([DatapointValueSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
    ExtendedStatistics: t.Optional(t.Intersect([DatapointValueMapSchema, t.Unknown()])),
  },
  { description: 'Encapsulates the statistical data that CloudWatch computes from metric data.' },
)

export const DatapointsSchema = t.Array(DatapointSchema)

export const GetMetricStatisticsOutputSchema = t.Object({
  Label: t.Optional(t.Intersect([MetricLabelSchema, t.Unknown()])),
  Datapoints: t.Optional(t.Intersect([DatapointsSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1024 })

export const MetricStreamNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const MetricStreamFilterMetricNamesSchema = t.Array(MetricNameSchema)

export const MetricStreamFilterSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricNames: t.Optional(t.Intersect([MetricStreamFilterMetricNamesSchema, t.Unknown()])),
  },
  {
    description:
      "<p>This structure contains a metric namespace and optionally, a list of metric names, to either include in a metric stream or exclude from a metric stream.</p> <p>A metric stream's filters can include up to 1000 total names. This limit applies to the sum of namespace names and metric names in the filters. For example, this could include 10 metric namespace filters with 99 metrics each, or 20 namespace filters with 49 metrics specified in each filter.</p>",
  },
)

export const MetricStreamFiltersSchema = t.Array(MetricStreamFilterSchema)

export const MetricStreamStateSchema = t.String()

export const MetricStreamOutputFormatSchema = t.UnionEnum(['json', 'opentelemetry0.7'], {
  default: undefined,
})

export const MetricStreamStatisticsMetricSchema = t.Object(
  {
    Namespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
  },
  {
    description:
      'This object contains the information for one metric that is to be streamed with additional statistics.',
  },
)

export const MetricStreamStatisticsIncludeMetricsSchema = t.Array(
  MetricStreamStatisticsMetricSchema,
)

export const MetricStreamStatisticSchema = t.String()

export const MetricStreamStatisticsAdditionalStatisticsSchema = t.Array(MetricStreamStatisticSchema)

export const MetricStreamStatisticsConfigurationSchema = t.Object(
  {
    IncludeMetrics: t.Intersect([MetricStreamStatisticsIncludeMetricsSchema, t.Unknown()]),
    AdditionalStatistics: t.Intersect([
      MetricStreamStatisticsAdditionalStatisticsSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. This structure contains information for one metric that includes additional statistics in the stream. For more information about statistics, see CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>.',
  },
)

export const MetricStreamStatisticsConfigurationsSchema = t.Array(
  MetricStreamStatisticsConfigurationSchema,
)

export const IncludeLinkedAccountsMetricsSchema = t.Boolean()

export const GetMetricStreamOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([MetricStreamNameSchema, t.Unknown()])),
  IncludeFilters: t.Optional(t.Intersect([MetricStreamFiltersSchema, t.Unknown()])),
  ExcludeFilters: t.Optional(t.Intersect([MetricStreamFiltersSchema, t.Unknown()])),
  FirehoseArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([MetricStreamStateSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  OutputFormat: t.Optional(t.Intersect([MetricStreamOutputFormatSchema, t.Unknown()])),
  StatisticsConfigurations: t.Optional(
    t.Intersect([MetricStreamStatisticsConfigurationsSchema, t.Unknown()]),
  ),
  IncludeLinkedAccountsMetrics: t.Optional(
    t.Intersect([IncludeLinkedAccountsMetricsSchema, t.Unknown()]),
  ),
})

export const MetricWidgetImageSchema = t.String()

export const GetMetricWidgetImageOutputSchema = t.Object({
  MetricWidgetImage: t.Optional(t.Intersect([MetricWidgetImageSchema, t.Unknown()])),
})

export const LastModifiedSchema = t.Date()

export const SizeSchema = t.Integer({ maximum: 9007199254740991 })

export const DashboardEntrySchema = t.Object(
  {
    DashboardName: t.Optional(t.Intersect([DashboardNameSchema, t.Unknown()])),
    DashboardArn: t.Optional(t.Intersect([DashboardArnSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
  },
  { description: 'Represents a specific dashboard.' },
)

export const DashboardEntriesSchema = t.Array(DashboardEntrySchema)

export const ListDashboardsOutputSchema = t.Object({
  DashboardEntries: t.Optional(t.Intersect([DashboardEntriesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TemplateNameSchema = t.String({
  pattern: '[0-9A-Za-z][\\-\\.\\_0-9A-Za-z]{0,126}[0-9A-Za-z]',
  minLength: 1,
  maxLength: 128,
})

export const ManagedRuleStateSchema = t.Object(
  {
    RuleName: t.Intersect([InsightRuleNameSchema, t.Unknown()]),
    State: t.Intersect([InsightRuleStateSchema, t.Unknown()]),
  },
  { description: ' The status of a managed Contributor Insights rule. ' },
)

export const ManagedRuleDescriptionSchema = t.Object(
  {
    TemplateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    ResourceARN: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    RuleState: t.Optional(t.Intersect([ManagedRuleStateSchema, t.Unknown()])),
  },
  {
    description:
      ' Contains information about managed Contributor Insights rules, as returned by <code>ListManagedInsightRules</code>. ',
  },
)

export const ManagedRuleDescriptionsSchema = t.Array(ManagedRuleDescriptionSchema)

export const ListManagedInsightRulesOutputSchema = t.Object({
  ManagedRules: t.Optional(t.Intersect([ManagedRuleDescriptionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MetricStreamEntrySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MetricStreamNameSchema, t.Unknown()])),
    FirehoseArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MetricStreamStateSchema, t.Unknown()])),
    OutputFormat: t.Optional(t.Intersect([MetricStreamOutputFormatSchema, t.Unknown()])),
  },
  { description: 'This structure contains the configuration information about one metric stream.' },
)

export const MetricStreamEntriesSchema = t.Array(MetricStreamEntrySchema)

export const ListMetricStreamsOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Entries: t.Optional(t.Intersect([MetricStreamEntriesSchema, t.Unknown()])),
})

export const MetricsSchema = t.Array(MetricSchema)

export const OwningAccountsSchema = t.Array(AccountIdSchema)

export const ListMetricsOutputSchema = t.Object({
  Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  OwningAccounts: t.Optional(t.Intersect([OwningAccountsSchema, t.Unknown()])),
})

export const DimensionFilterSchema = t.Object(
  {
    Name: t.Intersect([DimensionNameSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([DimensionValueSchema, t.Unknown()])),
  },
  { description: 'Represents filters for a dimension.' },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A key-value pair associated with a CloudWatch resource.' },
)

export const TagListSchema = t.Array(TagSchema)

export const ListTagsForResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const PutAnomalyDetectorOutputSchema = t.Object({})

export const LimitExceededFaultSchema = t.Unknown()

export const DataPathSchema = t.String()

export const MessageSchema = t.String()

export const DashboardValidationMessageSchema = t.Object(
  {
    DataPath: t.Optional(t.Intersect([DataPathSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'An error or warning for the operation.' },
)

export const DashboardValidationMessagesSchema = t.Array(DashboardValidationMessageSchema)

export const PutDashboardOutputSchema = t.Object({
  DashboardValidationMessages: t.Optional(
    t.Intersect([DashboardValidationMessagesSchema, t.Unknown()]),
  ),
})

export const DashboardInvalidInputErrorSchema = t.Unknown()

export const PutInsightRuleOutputSchema = t.Object({})

export const PutManagedInsightRulesOutputSchema = t.Object({
  Failures: t.Optional(t.Intersect([BatchFailuresSchema, t.Unknown()])),
})

export const ManagedRuleSchema = t.Object(
  {
    TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      " Contains the information that's required to enable a managed Contributor Insights rule for an Amazon Web Services resource. ",
  },
)

export const StatisticSetSchema = t.Object(
  {
    SampleCount: t.Intersect([DatapointValueSchema, t.Unknown()]),
    Sum: t.Intersect([DatapointValueSchema, t.Unknown()]),
    Minimum: t.Intersect([DatapointValueSchema, t.Unknown()]),
    Maximum: t.Intersect([DatapointValueSchema, t.Unknown()]),
  },
  { description: 'Represents a set of statistics that describes a specific metric. ' },
)

export const ValuesSchema = t.Array(DatapointValueSchema)

export const CountsSchema = t.Array(DatapointValueSchema)

export const StorageResolutionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MetricDatumSchema = t.Object(
  {
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([DatapointValueSchema, t.Unknown()])),
    StatisticValues: t.Optional(t.Intersect([StatisticSetSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ValuesSchema, t.Unknown()])),
    Counts: t.Optional(t.Intersect([CountsSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
    StorageResolution: t.Optional(t.Intersect([StorageResolutionSchema, t.Unknown()])),
  },
  {
    description:
      'Encapsulates the information sent to either create a metric or add new values to be aggregated into an existing metric.',
  },
)

export const PutMetricStreamOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
})

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const InvalidFormatFaultSchema = t.Unknown()

export const StartMetricStreamsOutputSchema = t.Object({})

export const StopMetricStreamsOutputSchema = t.Object({})

export const TagResourceOutputSchema = t.Object({})

export const UntagResourceOutputSchema = t.Object({})

export const ActionPrefixSchema = t.String({ minLength: 1, maxLength: 1024 })

export const AlarmNamePrefixSchema = t.String({ minLength: 1, maxLength: 255 })

export const AlarmNamesSchema = t.Array(AlarmNameSchema, { maxItems: 100 })

export const AlarmTypesSchema = t.Array(AlarmTypeSchema)

export const AnomalyDetectorTypesSchema = t.Array(AnomalyDetectorTypeSchema, { maxItems: 2 })

export const DashboardNamePrefixSchema = t.String()

export const DashboardNamesSchema = t.Array(DashboardNameSchema)

export const DeleteAlarmsInputSchema = t.Object(
  { AlarmNames: t.Intersect([AlarmNamesSchema, t.Unknown()]) },
  { title: 'DeleteAlarmsInput' },
)

export const DeleteAnomalyDetectorInputSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Stat: t.Optional(t.Intersect([AnomalyDetectorMetricStatSchema, t.Unknown()])),
    SingleMetricAnomalyDetector: t.Optional(
      t.Intersect([SingleMetricAnomalyDetectorSchema, t.Unknown()]),
    ),
    MetricMathAnomalyDetector: t.Optional(
      t.Intersect([MetricMathAnomalyDetectorSchema, t.Unknown()]),
    ),
  },
  { title: 'DeleteAnomalyDetectorInput' },
)

export const DeleteDashboardsInputSchema = t.Object(
  { DashboardNames: t.Intersect([DashboardNamesSchema, t.Unknown()]) },
  { title: 'DeleteDashboardsInput' },
)

export const InsightRuleNamesSchema = t.Array(InsightRuleNameSchema)

export const DeleteInsightRulesInputSchema = t.Object(
  { RuleNames: t.Intersect([InsightRuleNamesSchema, t.Unknown()]) },
  { title: 'DeleteInsightRulesInput' },
)

export const DeleteMetricStreamInputSchema = t.Object(
  { Name: t.Intersect([MetricStreamNameSchema, t.Unknown()]) },
  { title: 'DeleteMetricStreamInput' },
)

export const MaxRecordsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ScanBySchema = t.UnionEnum(['TimestampDescending', 'TimestampAscending'], {
  default: undefined,
})

export const DescribeAlarmHistoryInputSchema = t.Object(
  {
    AlarmName: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])),
    AlarmTypes: t.Optional(t.Intersect([AlarmTypesSchema, t.Unknown()])),
    HistoryItemType: t.Optional(t.Intersect([HistoryItemTypeSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ScanBy: t.Optional(t.Intersect([ScanBySchema, t.Unknown()])),
  },
  { title: 'DescribeAlarmHistoryInput' },
)

export const DescribeAlarmsForMetricInputSchema = t.Object(
  {
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Namespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    Statistic: t.Optional(t.Intersect([StatisticSchema, t.Unknown()])),
    ExtendedStatistic: t.Optional(t.Intersect([ExtendedStatisticSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([PeriodSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
  },
  { title: 'DescribeAlarmsForMetricInput' },
)

export const DescribeAlarmsInputSchema = t.Object(
  {
    AlarmNames: t.Optional(t.Intersect([AlarmNamesSchema, t.Unknown()])),
    AlarmNamePrefix: t.Optional(t.Intersect([AlarmNamePrefixSchema, t.Unknown()])),
    AlarmTypes: t.Optional(t.Intersect([AlarmTypesSchema, t.Unknown()])),
    ChildrenOfAlarmName: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])),
    ParentsOfAlarmName: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])),
    StateValue: t.Optional(t.Intersect([StateValueSchema, t.Unknown()])),
    ActionPrefix: t.Optional(t.Intersect([ActionPrefixSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAlarmsInput' },
)

export const MaxReturnedResultsCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const DescribeAnomalyDetectorsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxReturnedResultsCountSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    AnomalyDetectorTypes: t.Optional(t.Intersect([AnomalyDetectorTypesSchema, t.Unknown()])),
  },
  { title: 'DescribeAnomalyDetectorsInput' },
)

export const InsightRuleMaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const DescribeInsightRulesInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([InsightRuleMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeInsightRulesInput' },
)

export const DimensionFiltersSchema = t.Array(DimensionFilterSchema, { maxItems: 10 })

export const DisableAlarmActionsInputSchema = t.Object(
  { AlarmNames: t.Intersect([AlarmNamesSchema, t.Unknown()]) },
  { title: 'DisableAlarmActionsInput' },
)

export const DisableInsightRulesInputSchema = t.Object(
  { RuleNames: t.Intersect([InsightRuleNamesSchema, t.Unknown()]) },
  { title: 'DisableInsightRulesInput' },
)

export const EnableAlarmActionsInputSchema = t.Object(
  { AlarmNames: t.Intersect([AlarmNamesSchema, t.Unknown()]) },
  { title: 'EnableAlarmActionsInput' },
)

export const EnableInsightRulesInputSchema = t.Object(
  { RuleNames: t.Intersect([InsightRuleNamesSchema, t.Unknown()]) },
  { title: 'EnableInsightRulesInput' },
)

export const ExtendedStatisticsSchema = t.Array(ExtendedStatisticSchema, {
  minItems: 1,
  maxItems: 10,
})

export const GetDashboardInputSchema = t.Object(
  { DashboardName: t.Intersect([DashboardNameSchema, t.Unknown()]) },
  { title: 'GetDashboardInput' },
)

export const InsightRuleUnboundIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const InsightRuleMetricListSchema = t.Array(InsightRuleMetricNameSchema)

export const InsightRuleOrderBySchema = t.String({
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 32,
})

export const GetInsightRuleReportInputSchema = t.Object(
  {
    RuleName: t.Intersect([InsightRuleNameSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Period: t.Intersect([PeriodSchema, t.Unknown()]),
    MaxContributorCount: t.Optional(t.Intersect([InsightRuleUnboundIntegerSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([InsightRuleMetricListSchema, t.Unknown()])),
    OrderBy: t.Optional(t.Intersect([InsightRuleOrderBySchema, t.Unknown()])),
  },
  { title: 'GetInsightRuleReportInput' },
)

export const GetMetricDataMaxDatapointsSchema = t.Integer({ maximum: 9007199254740991 })

export const LabelOptionsSchema = t.Object(
  { Timezone: t.Optional(t.Intersect([GetMetricDataLabelTimezoneSchema, t.Unknown()])) },
  {
    description:
      '<p>This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels that are associated with returned metrics display the correct time for your time zone. </p> <p>The <code>Timezone</code> value affects a label only if you have a time-based dynamic expression in the label. For more information about dynamic expressions in labels, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
  },
)

export const GetMetricDataInputSchema = t.Object(
  {
    MetricDataQueries: t.Intersect([MetricDataQueriesSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ScanBy: t.Optional(t.Intersect([ScanBySchema, t.Unknown()])),
    MaxDatapoints: t.Optional(t.Intersect([GetMetricDataMaxDatapointsSchema, t.Unknown()])),
    LabelOptions: t.Optional(t.Intersect([LabelOptionsSchema, t.Unknown()])),
  },
  { title: 'GetMetricDataInput' },
)

export const StatisticsSchema = t.Array(StatisticSchema, { minItems: 1, maxItems: 5 })

export const GetMetricStatisticsInputSchema = t.Object(
  {
    Namespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Period: t.Intersect([PeriodSchema, t.Unknown()]),
    Statistics: t.Optional(t.Intersect([StatisticsSchema, t.Unknown()])),
    ExtendedStatistics: t.Optional(t.Intersect([ExtendedStatisticsSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
  },
  { title: 'GetMetricStatisticsInput' },
)

export const GetMetricStreamInputSchema = t.Object(
  { Name: t.Intersect([MetricStreamNameSchema, t.Unknown()]) },
  { title: 'GetMetricStreamInput' },
)

export const MetricWidgetSchema = t.String()

export const OutputFormatSchema = t.String()

export const GetMetricWidgetImageInputSchema = t.Object(
  {
    MetricWidget: t.Intersect([MetricWidgetSchema, t.Unknown()]),
    OutputFormat: t.Optional(t.Intersect([OutputFormatSchema, t.Unknown()])),
  },
  { title: 'GetMetricWidgetImageInput' },
)

export const IncludeLinkedAccountsSchema = t.Boolean()

export const ListDashboardsInputSchema = t.Object(
  {
    DashboardNamePrefix: t.Optional(t.Intersect([DashboardNamePrefixSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListDashboardsInput' },
)

export const ListManagedInsightRulesInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([InsightRuleMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListManagedInsightRulesInput' },
)

export const ListMetricStreamsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListMetricStreamsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListMetricStreamsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMetricStreamsInput' },
)

export const RecentlyActiveSchema = t.Literal('PT3H')

export const ListMetricsInputSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionFiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    RecentlyActive: t.Optional(t.Intersect([RecentlyActiveSchema, t.Unknown()])),
    IncludeLinkedAccounts: t.Optional(t.Intersect([IncludeLinkedAccountsSchema, t.Unknown()])),
    OwningAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { title: 'ListMetricsInput' },
)

export const ListTagsForResourceInputSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceInput' },
)

export const ManagedRulesSchema = t.Array(ManagedRuleSchema)

export const MetricDataSchema = t.Array(MetricDatumSchema)

export const MetricStreamNamesSchema = t.Array(MetricStreamNameSchema)

export const PutAnomalyDetectorInputSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Stat: t.Optional(t.Intersect([AnomalyDetectorMetricStatSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([AnomalyDetectorConfigurationSchema, t.Unknown()])),
    SingleMetricAnomalyDetector: t.Optional(
      t.Intersect([SingleMetricAnomalyDetectorSchema, t.Unknown()]),
    ),
    MetricMathAnomalyDetector: t.Optional(
      t.Intersect([MetricMathAnomalyDetectorSchema, t.Unknown()]),
    ),
  },
  { title: 'PutAnomalyDetectorInput' },
)

export const PutCompositeAlarmInputSchema = t.Object(
  {
    ActionsEnabled: t.Optional(t.Intersect([ActionsEnabledSchema, t.Unknown()])),
    AlarmActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    AlarmDescription: t.Optional(t.Intersect([AlarmDescriptionSchema, t.Unknown()])),
    AlarmName: t.Intersect([AlarmNameSchema, t.Unknown()]),
    AlarmRule: t.Intersect([AlarmRuleSchema, t.Unknown()]),
    InsufficientDataActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    OKActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ActionsSuppressor: t.Optional(t.Intersect([AlarmArnSchema, t.Unknown()])),
    ActionsSuppressorWaitPeriod: t.Optional(t.Intersect([SuppressorPeriodSchema, t.Unknown()])),
    ActionsSuppressorExtensionPeriod: t.Optional(
      t.Intersect([SuppressorPeriodSchema, t.Unknown()]),
    ),
  },
  { title: 'PutCompositeAlarmInput' },
)

export const PutDashboardInputSchema = t.Object(
  {
    DashboardName: t.Intersect([DashboardNameSchema, t.Unknown()]),
    DashboardBody: t.Intersect([DashboardBodySchema, t.Unknown()]),
  },
  { title: 'PutDashboardInput' },
)

export const PutInsightRuleInputSchema = t.Object(
  {
    RuleName: t.Intersect([InsightRuleNameSchema, t.Unknown()]),
    RuleState: t.Optional(t.Intersect([InsightRuleStateSchema, t.Unknown()])),
    RuleDefinition: t.Intersect([InsightRuleDefinitionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutInsightRuleInput' },
)

export const PutManagedInsightRulesInputSchema = t.Object(
  { ManagedRules: t.Intersect([ManagedRulesSchema, t.Unknown()]) },
  { title: 'PutManagedInsightRulesInput' },
)

export const PutMetricAlarmInputSchema = t.Object(
  {
    AlarmName: t.Intersect([AlarmNameSchema, t.Unknown()]),
    AlarmDescription: t.Optional(t.Intersect([AlarmDescriptionSchema, t.Unknown()])),
    ActionsEnabled: t.Optional(t.Intersect([ActionsEnabledSchema, t.Unknown()])),
    OKActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    AlarmActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    InsufficientDataActions: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticSchema, t.Unknown()])),
    ExtendedStatistic: t.Optional(t.Intersect([ExtendedStatisticSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([PeriodSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StandardUnitSchema, t.Unknown()])),
    EvaluationPeriods: t.Intersect([EvaluationPeriodsSchema, t.Unknown()]),
    DatapointsToAlarm: t.Optional(t.Intersect([DatapointsToAlarmSchema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([ThresholdSchema, t.Unknown()])),
    ComparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    TreatMissingData: t.Optional(t.Intersect([TreatMissingDataSchema, t.Unknown()])),
    EvaluateLowSampleCountPercentile: t.Optional(
      t.Intersect([EvaluateLowSampleCountPercentileSchema, t.Unknown()]),
    ),
    Metrics: t.Optional(t.Intersect([MetricDataQueriesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ThresholdMetricId: t.Optional(t.Intersect([MetricIdSchema, t.Unknown()])),
  },
  { title: 'PutMetricAlarmInput' },
)

export const PutMetricDataInputSchema = t.Object(
  {
    Namespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    MetricData: t.Intersect([MetricDataSchema, t.Unknown()]),
  },
  { title: 'PutMetricDataInput' },
)

export const PutMetricStreamInputSchema = t.Object(
  {
    Name: t.Intersect([MetricStreamNameSchema, t.Unknown()]),
    IncludeFilters: t.Optional(t.Intersect([MetricStreamFiltersSchema, t.Unknown()])),
    ExcludeFilters: t.Optional(t.Intersect([MetricStreamFiltersSchema, t.Unknown()])),
    FirehoseArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    RoleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    OutputFormat: t.Intersect([MetricStreamOutputFormatSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    StatisticsConfigurations: t.Optional(
      t.Intersect([MetricStreamStatisticsConfigurationsSchema, t.Unknown()]),
    ),
    IncludeLinkedAccountsMetrics: t.Optional(
      t.Intersect([IncludeLinkedAccountsMetricsSchema, t.Unknown()]),
    ),
  },
  { title: 'PutMetricStreamInput' },
)

export const SetAlarmStateInputSchema = t.Object(
  {
    AlarmName: t.Intersect([AlarmNameSchema, t.Unknown()]),
    StateValue: t.Intersect([StateValueSchema, t.Unknown()]),
    StateReason: t.Intersect([StateReasonSchema, t.Unknown()]),
    StateReasonData: t.Optional(t.Intersect([StateReasonDataSchema, t.Unknown()])),
  },
  { title: 'SetAlarmStateInput' },
)

export const StartMetricStreamsInputSchema = t.Object(
  { Names: t.Intersect([MetricStreamNamesSchema, t.Unknown()]) },
  { title: 'StartMetricStreamsInput' },
)

export const StopMetricStreamsInputSchema = t.Object(
  { Names: t.Intersect([MetricStreamNamesSchema, t.Unknown()]) },
  { title: 'StopMetricStreamsInput' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UntagResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)
