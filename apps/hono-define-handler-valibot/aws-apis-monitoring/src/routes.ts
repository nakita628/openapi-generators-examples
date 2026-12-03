import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlarmNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type AlarmName = v.InferOutput<typeof AlarmNameSchema>

export const ResourceNotFoundSchema = v.any()

export type ResourceNotFound = v.InferOutput<typeof ResourceNotFoundSchema>

export const DeleteAnomalyDetectorOutputSchema = v.partial(v.object({}))

export type DeleteAnomalyDetectorOutput = v.InferOutput<typeof DeleteAnomalyDetectorOutputSchema>

export const DimensionNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DimensionName = v.InferOutput<typeof DimensionNameSchema>

export const DimensionValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type DimensionValue = v.InferOutput<typeof DimensionValueSchema>

export const DimensionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DimensionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the dimension. Dimension names must contain only ASCII characters, must include at least one non-whitespace character, and cannot start with a colon (<code>:</code>). ASCII control characters are not supported as part of dimension names.',
        ),
      ),
    ]),
    Value: v.intersect([
      DimensionValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the dimension. Dimension values must contain only ASCII characters and must include at least one non-whitespace character. ASCII control characters are not supported as part of dimension values.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A dimension is a name/value pair that is part of the identity of a metric. Because dimensions are part of the unique identifier for a metric, whenever you add a unique name/value pair to one of your metrics, you are creating a new variation of that metric. For example, many Amazon EC2 metrics publish <code>InstanceId</code> as a dimension name, and the actual instance ID as the value for that dimension.</p> <p>You can assign up to 30 dimensions to a metric.</p>',
  ),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const NamespaceSchema = v.pipe(
  v.string(),
  v.regex(/[^:].*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const MetricNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const DimensionsSchema = v.pipe(v.array(DimensionSchema), v.maxLength(30))

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const AnomalyDetectorMetricStatSchema = v.pipe(
  v.string(),
  v.regex(
    /(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\d{1,2}(\.\d{0,10})?|100)|[ou]\d+(\.\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\(((((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?:((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%|((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%:(((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?)\)|(TM|TC|TS|WM|PR)\(((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)):((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?|((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?:(\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))\)/,
  ),
  v.maxCodePoints(50),
)

export type AnomalyDetectorMetricStat = v.InferOutput<typeof AnomalyDetectorMetricStatSchema>

export const MetricIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type MetricId = v.InferOutput<typeof MetricIdSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.intersect([
        NamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the metric.')),
      ]),
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the metric. This is a required field.')),
      ]),
      Dimensions: v.intersect([
        DimensionsSchema,
        v.pipe(v.any(), v.description('The dimensions for the metric.')),
      ]),
    }),
  ),
  v.description('Represents a specific metric.'),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const PeriodSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type Period = v.InferOutput<typeof PeriodSchema>

export const StatSchema = v.string()

export type Stat = v.InferOutput<typeof StatSchema>

export const StandardUnitSchema = v.picklist([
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
])

export type StandardUnit = v.InferOutput<typeof StandardUnitSchema>

export const MetricStatSchema = v.pipe(
  v.object({
    Metric: v.intersect([
      MetricSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metric to return, including the metric name, namespace, and dimensions.',
        ),
      ),
    ]),
    Period: v.intersect([
      PeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
        ),
      ),
    ]),
    Stat: v.intersect([
      StatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
        ),
      ),
    ]),
    Unit: v.optional(
      v.intersect([
        StandardUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'This structure defines the metric to be returned, along with the statistics, period, and units.',
  ),
)

export type MetricStat = v.InferOutput<typeof MetricStatSchema>

export const MetricExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type MetricExpression = v.InferOutput<typeof MetricExpressionSchema>

export const MetricLabelSchema = v.string()

export type MetricLabel = v.InferOutput<typeof MetricLabelSchema>

export const ReturnDataSchema = v.boolean()

export type ReturnData = v.InferOutput<typeof ReturnDataSchema>

export const AccountIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const MetricDataQuerySchema = v.pipe(
  v.object({
    Id: v.intersect([
      MetricIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
        ),
      ),
    ]),
    MetricStat: v.optional(
      v.intersect([
        MetricStatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
          ),
        ),
      ]),
    ),
    Expression: v.optional(
      v.intersect([
        MetricExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
          ),
        ),
      ]),
    ),
    Label: v.optional(
      v.intersect([
        MetricLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
          ),
        ),
      ]),
    ),
    ReturnData: v.optional(
      v.intersect([
        ReturnDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
          ),
        ),
      ]),
    ),
    Period: v.optional(
      v.intersect([
        PeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
          ),
        ),
      ]),
    ),
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
  ),
)

export type MetricDataQuery = v.InferOutput<typeof MetricDataQuerySchema>

export const MetricDataQueriesSchema = v.array(MetricDataQuerySchema)

export type MetricDataQueries = v.InferOutput<typeof MetricDataQueriesSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServiceFaultSchema = v.any()

export type InternalServiceFault = v.InferOutput<typeof InternalServiceFaultSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const MissingRequiredParameterExceptionSchema = v.any()

export type MissingRequiredParameterException = v.InferOutput<
  typeof MissingRequiredParameterExceptionSchema
>

export const InvalidParameterCombinationExceptionSchema = v.any()

export type InvalidParameterCombinationException = v.InferOutput<
  typeof InvalidParameterCombinationExceptionSchema
>

export const DeleteDashboardsOutputSchema = v.partial(v.object({}))

export type DeleteDashboardsOutput = v.InferOutput<typeof DeleteDashboardsOutputSchema>

export const DashboardNameSchema = v.string()

export type DashboardName = v.InferOutput<typeof DashboardNameSchema>

export const DashboardNotFoundErrorSchema = v.any()

export type DashboardNotFoundError = v.InferOutput<typeof DashboardNotFoundErrorSchema>

export const FailureResourceSchema = v.string()

export type FailureResource = v.InferOutput<typeof FailureResourceSchema>

export const ExceptionTypeSchema = v.string()

export type ExceptionType = v.InferOutput<typeof ExceptionTypeSchema>

export const FailureCodeSchema = v.string()

export type FailureCode = v.InferOutput<typeof FailureCodeSchema>

export const FailureDescriptionSchema = v.string()

export type FailureDescription = v.InferOutput<typeof FailureDescriptionSchema>

export const PartialFailureSchema = v.pipe(
  v.partial(
    v.object({
      FailureResource: v.intersect([
        FailureResourceSchema,
        v.pipe(v.any(), v.description('The specified rule that could not be deleted.')),
      ]),
      ExceptionType: v.intersect([
        ExceptionTypeSchema,
        v.pipe(v.any(), v.description('The type of error.')),
      ]),
      FailureCode: v.intersect([
        FailureCodeSchema,
        v.pipe(v.any(), v.description('The code of the error.')),
      ]),
      FailureDescription: v.intersect([
        FailureDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the error.')),
      ]),
    }),
  ),
  v.description(
    'This array is empty if the API operation was successful for all the rules specified in the request. If the operation could not process one of the rules, the following data is returned for each of those rules.',
  ),
)

export type PartialFailure = v.InferOutput<typeof PartialFailureSchema>

export const BatchFailuresSchema = v.array(PartialFailureSchema)

export type BatchFailures = v.InferOutput<typeof BatchFailuresSchema>

export const DeleteInsightRulesOutputSchema = v.partial(
  v.object({
    Failures: v.intersect([
      BatchFailuresSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array listing the rules that could not be deleted. You cannot delete built-in rules.',
        ),
      ),
    ]),
  }),
)

export type DeleteInsightRulesOutput = v.InferOutput<typeof DeleteInsightRulesOutputSchema>

export const InsightRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/[\x20-\x7E]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type InsightRuleName = v.InferOutput<typeof InsightRuleNameSchema>

export const DeleteMetricStreamOutputSchema = v.partial(v.object({}))

export type DeleteMetricStreamOutput = v.InferOutput<typeof DeleteMetricStreamOutputSchema>

export const AlarmTypeSchema = v.picklist(['CompositeAlarm', 'MetricAlarm'])

export type AlarmType = v.InferOutput<typeof AlarmTypeSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const HistoryItemTypeSchema = v.picklist(['ConfigurationUpdate', 'StateUpdate', 'Action'])

export type HistoryItemType = v.InferOutput<typeof HistoryItemTypeSchema>

export const HistorySummarySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type HistorySummary = v.InferOutput<typeof HistorySummarySchema>

export const HistoryDataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4095))

export type HistoryData = v.InferOutput<typeof HistoryDataSchema>

export const AlarmHistoryItemSchema = v.pipe(
  v.partial(
    v.object({
      AlarmName: v.intersect([
        AlarmNameSchema,
        v.pipe(v.any(), v.description('The descriptive name for the alarm.')),
      ]),
      AlarmType: v.intersect([
        AlarmTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of alarm, either metric alarm or composite alarm.'),
        ),
      ]),
      Timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time stamp for the alarm history item.')),
      ]),
      HistoryItemType: v.intersect([
        HistoryItemTypeSchema,
        v.pipe(v.any(), v.description('The type of alarm history item.')),
      ]),
      HistorySummary: v.intersect([
        HistorySummarySchema,
        v.pipe(v.any(), v.description('A summary of the alarm history, in text format.')),
      ]),
      HistoryData: v.intersect([
        HistoryDataSchema,
        v.pipe(v.any(), v.description('Data about the alarm, in JSON format.')),
      ]),
    }),
  ),
  v.description('Represents the history of a specific alarm.'),
)

export type AlarmHistoryItem = v.InferOutput<typeof AlarmHistoryItemSchema>

export const AlarmHistoryItemsSchema = v.array(AlarmHistoryItemSchema)

export type AlarmHistoryItems = v.InferOutput<typeof AlarmHistoryItemsSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeAlarmHistoryOutputSchema = v.partial(
  v.object({
    AlarmHistoryItems: v.intersect([
      AlarmHistoryItemsSchema,
      v.pipe(v.any(), v.description('The alarm histories, in JSON format.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token that marks the start of the next batch of returned results.'),
      ),
    ]),
  }),
)

export type DescribeAlarmHistoryOutput = v.InferOutput<typeof DescribeAlarmHistoryOutputSchema>

export const InvalidNextTokenSchema = v.any()

export type InvalidNextToken = v.InferOutput<typeof InvalidNextTokenSchema>

export const ActionsEnabledSchema = v.boolean()

export type ActionsEnabled = v.InferOutput<typeof ActionsEnabledSchema>

export const ResourceNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ResourceListSchema = v.pipe(v.array(ResourceNameSchema), v.maxLength(5))

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const AlarmArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type AlarmArn = v.InferOutput<typeof AlarmArnSchema>

export const AlarmDescriptionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type AlarmDescription = v.InferOutput<typeof AlarmDescriptionSchema>

export const AlarmRuleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10240))

export type AlarmRule = v.InferOutput<typeof AlarmRuleSchema>

export const StateReasonSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1023))

export type StateReason = v.InferOutput<typeof StateReasonSchema>

export const StateReasonDataSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000))

export type StateReasonData = v.InferOutput<typeof StateReasonDataSchema>

export const StateValueSchema = v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA'])

export type StateValue = v.InferOutput<typeof StateValueSchema>

export const ActionsSuppressedBySchema = v.picklist(['WaitPeriod', 'ExtensionPeriod', 'Alarm'])

export type ActionsSuppressedBy = v.InferOutput<typeof ActionsSuppressedBySchema>

export const ActionsSuppressedReasonSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type ActionsSuppressedReason = v.InferOutput<typeof ActionsSuppressedReasonSchema>

export const SuppressorPeriodSchema = v.pipe(v.number(), v.integer())

export type SuppressorPeriod = v.InferOutput<typeof SuppressorPeriodSchema>

export const CompositeAlarmSchema = v.pipe(
  v.partial(
    v.object({
      ActionsEnabled: v.intersect([
        ActionsEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether actions should be executed during any changes to the alarm state.',
          ),
        ),
      ]),
      AlarmActions: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions to execute when this alarm transitions to the ALARM state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      AlarmArn: v.intersect([
        AlarmArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the alarm.')),
      ]),
      AlarmConfigurationUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time stamp of the last update to the alarm configuration.'),
        ),
      ]),
      AlarmDescription: v.intersect([
        AlarmDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the alarm.')),
      ]),
      AlarmName: v.intersect([
        AlarmNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm.')),
      ]),
      AlarmRule: v.intersect([
        AlarmRuleSchema,
        v.pipe(
          v.any(),
          v.description('The rule that this alarm uses to evaluate its alarm state.'),
        ),
      ]),
      InsufficientDataActions: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      OKActions: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions to execute when this alarm transitions to the OK state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      StateReason: v.intersect([
        StateReasonSchema,
        v.pipe(v.any(), v.description('An explanation for the alarm state, in text format.')),
      ]),
      StateReasonData: v.intersect([
        StateReasonDataSchema,
        v.pipe(v.any(), v.description('An explanation for the alarm state, in JSON format.')),
      ]),
      StateUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "Tracks the timestamp of any state update, even if <code>StateValue</code> doesn't change.",
          ),
        ),
      ]),
      StateValue: v.intersect([
        StateValueSchema,
        v.pipe(v.any(), v.description('The state value for the alarm.')),
      ]),
      StateTransitionedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            " The timestamp of the last change to the alarm's <code>StateValue</code>. ",
          ),
        ),
      ]),
      ActionsSuppressedBy: v.intersect([
        ActionsSuppressedBySchema,
        v.pipe(
          v.any(),
          v.description(
            ' When the value is <code>ALARM</code>, it means that the actions are suppressed because the suppressor alarm is in <code>ALARM</code> When the value is <code>WaitPeriod</code>, it means that the actions are suppressed because the composite alarm is waiting for the suppressor alarm to go into into the <code>ALARM</code> state. The maximum waiting time is as specified in <code>ActionsSuppressorWaitPeriod</code>. After this time, the composite alarm performs its actions. When the value is <code>ExtensionPeriod</code>, it means that the actions are suppressed because the composite alarm is waiting after the suppressor alarm went out of the <code>ALARM</code> state. The maximum waiting time is as specified in <code>ActionsSuppressorExtensionPeriod</code>. After this time, the composite alarm performs its actions. ',
          ),
        ),
      ]),
      ActionsSuppressedReason: v.intersect([
        ActionsSuppressedReasonSchema,
        v.pipe(v.any(), v.description(' Captures the reason for action suppression. ')),
      ]),
      ActionsSuppressor: v.intersect([
        AlarmArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Actions will be suppressed if the suppressor alarm is in the <code>ALARM</code> state. <code>ActionsSuppressor</code> can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ',
          ),
        ),
      ]),
      ActionsSuppressorWaitPeriod: v.intersect([
        SuppressorPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>WaitPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
          ),
        ),
      ]),
      ActionsSuppressorExtensionPeriod: v.intersect([
        SuppressorPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>ExtensionPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details about a composite alarm.'),
)

export type CompositeAlarm = v.InferOutput<typeof CompositeAlarmSchema>

export const CompositeAlarmsSchema = v.array(CompositeAlarmSchema)

export type CompositeAlarms = v.InferOutput<typeof CompositeAlarmsSchema>

export const StatisticSchema = v.picklist(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'])

export type Statistic = v.InferOutput<typeof StatisticSchema>

export const ExtendedStatisticSchema = v.string()

export type ExtendedStatistic = v.InferOutput<typeof ExtendedStatisticSchema>

export const EvaluationPeriodsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type EvaluationPeriods = v.InferOutput<typeof EvaluationPeriodsSchema>

export const DatapointsToAlarmSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type DatapointsToAlarm = v.InferOutput<typeof DatapointsToAlarmSchema>

export const ThresholdSchema = v.number()

export type Threshold = v.InferOutput<typeof ThresholdSchema>

export const ComparisonOperatorSchema = v.picklist([
  'GreaterThanOrEqualToThreshold',
  'GreaterThanThreshold',
  'LessThanThreshold',
  'LessThanOrEqualToThreshold',
  'LessThanLowerOrGreaterThanUpperThreshold',
  'LessThanLowerThreshold',
  'GreaterThanUpperThreshold',
])

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const TreatMissingDataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type TreatMissingData = v.InferOutput<typeof TreatMissingDataSchema>

export const EvaluateLowSampleCountPercentileSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type EvaluateLowSampleCountPercentile = v.InferOutput<
  typeof EvaluateLowSampleCountPercentileSchema
>

export const EvaluationStateSchema = v.literal('PARTIAL_DATA')

export type EvaluationState = v.InferOutput<typeof EvaluationStateSchema>

export const MetricAlarmSchema = v.pipe(
  v.partial(
    v.object({
      AlarmName: v.intersect([
        AlarmNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm.')),
      ]),
      AlarmArn: v.intersect([
        AlarmArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the alarm.')),
      ]),
      AlarmDescription: v.intersect([
        AlarmDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the alarm.')),
      ]),
      AlarmConfigurationUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time stamp of the last update to the alarm configuration.'),
        ),
      ]),
      ActionsEnabled: v.intersect([
        ActionsEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether actions should be executed during any changes to the alarm state.',
          ),
        ),
      ]),
      OKActions: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions to execute when this alarm transitions to the <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      AlarmActions: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      InsufficientDataActions: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      StateValue: v.intersect([
        StateValueSchema,
        v.pipe(v.any(), v.description('The state value for the alarm.')),
      ]),
      StateReason: v.intersect([
        StateReasonSchema,
        v.pipe(v.any(), v.description('An explanation for the alarm state, in text format.')),
      ]),
      StateReasonData: v.intersect([
        StateReasonDataSchema,
        v.pipe(v.any(), v.description('An explanation for the alarm state, in JSON format.')),
      ]),
      StateUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time stamp of the last update to the value of either the <code>StateValue</code> or <code>EvaluationState</code> parameters.',
          ),
        ),
      ]),
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the metric associated with the alarm, if this is an alarm based on a single metric.',
          ),
        ),
      ]),
      Namespace: v.intersect([
        NamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the metric associated with the alarm.')),
      ]),
      Statistic: v.intersect([
        StatisticSchema,
        v.pipe(
          v.any(),
          v.description(
            'The statistic for the metric associated with the alarm, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>.',
          ),
        ),
      ]),
      ExtendedStatistic: v.intersect([
        ExtendedStatisticSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentile statistic for the metric associated with the alarm. Specify a value between p0.0 and p100.',
          ),
        ),
      ]),
      Dimensions: v.intersect([
        DimensionsSchema,
        v.pipe(v.any(), v.description('The dimensions for the metric associated with the alarm.')),
      ]),
      Period: v.intersect([
        PeriodSchema,
        v.pipe(
          v.any(),
          v.description('The period, in seconds, over which the statistic is applied.'),
        ),
      ]),
      Unit: v.intersect([
        StandardUnitSchema,
        v.pipe(v.any(), v.description('The unit of the metric associated with the alarm.')),
      ]),
      EvaluationPeriods: v.intersect([
        EvaluationPeriodsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of periods over which data is compared to the specified threshold.',
          ),
        ),
      ]),
      DatapointsToAlarm: v.intersect([
        DatapointsToAlarmSchema,
        v.pipe(
          v.any(),
          v.description('The number of data points that must be breaching to trigger the alarm.'),
        ),
      ]),
      Threshold: v.intersect([
        ThresholdSchema,
        v.pipe(v.any(), v.description('The value to compare with the specified statistic.')),
      ]),
      ComparisonOperator: v.intersect([
        ComparisonOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.',
          ),
        ),
      ]),
      TreatMissingData: v.intersect([
        TreatMissingDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets how this alarm is to handle missing data points. The valid values are <code>breaching</code>, <code>notBreaching</code>, <code>ignore</code>, and <code>missing</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data">Configuring how CloudWatch alarms treat missing data</a>.</p> <p>If this parameter is omitted, the default behavior of <code>missing</code> is used.</p>',
          ),
        ),
      ]),
      EvaluateLowSampleCountPercentile: v.intersect([
        EvaluateLowSampleCountPercentileSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used only for alarms based on percentiles. If <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If <code>evaluate</code> or this parameter is not used, the alarm is always evaluated and possibly changes state no matter how many data points are available.',
          ),
        ),
      ]),
      Metrics: v.intersect([
        MetricDataQueriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of MetricDataQuery structures, used in an alarm based on a metric math expression. Each structure either retrieves a metric or performs a math expression. One item in the Metrics array is the math expression that the alarm watches. This expression by designated by having <code>ReturnData</code> set to true.',
          ),
        ),
      ]),
      ThresholdMetricId: v.intersect([
        MetricIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'In an alarm based on an anomaly detection model, this is the ID of the <code>ANOMALY_DETECTION_BAND</code> function used as the threshold for the alarm.',
          ),
        ),
      ]),
      EvaluationState: v.intersect([
        EvaluationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the value of this field is <code>PARTIAL_DATA</code>, the alarm is being evaluated based on only partial data. This happens if the query used for the alarm returns more than 10,000 metrics. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Metrics_Insights_Alarm.html">Create alarms on Metrics Insights queries</a>.',
          ),
        ),
      ]),
      StateTransitionedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time that the alarm's <code>StateValue</code> most recently changed.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The details about a metric alarm.'),
)

export type MetricAlarm = v.InferOutput<typeof MetricAlarmSchema>

export const MetricAlarmsSchema = v.array(MetricAlarmSchema)

export type MetricAlarms = v.InferOutput<typeof MetricAlarmsSchema>

export const DescribeAlarmsOutputSchema = v.partial(
  v.object({
    CompositeAlarms: v.intersect([
      CompositeAlarmsSchema,
      v.pipe(
        v.any(),
        v.description('The information about any composite alarms returned by the operation.'),
      ),
    ]),
    MetricAlarms: v.intersect([
      MetricAlarmsSchema,
      v.pipe(
        v.any(),
        v.description('The information about any metric alarms returned by the operation.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token that marks the start of the next batch of returned results.'),
      ),
    ]),
  }),
)

export type DescribeAlarmsOutput = v.InferOutput<typeof DescribeAlarmsOutputSchema>

export const DescribeAlarmsForMetricOutputSchema = v.partial(
  v.object({
    MetricAlarms: v.intersect([
      MetricAlarmsSchema,
      v.pipe(v.any(), v.description('The information for each alarm with the specified metric.')),
    ]),
  }),
)

export type DescribeAlarmsForMetricOutput = v.InferOutput<
  typeof DescribeAlarmsForMetricOutputSchema
>

export const RangeSchema = v.pipe(
  v.object({
    StartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "The start time of the range to exclude. The format is <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
        ),
      ),
    ]),
    EndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "The end time of the range to exclude. The format is <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies one range of days or times to exclude from use for training an anomaly detection model.',
  ),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const AnomalyDetectorExcludedTimeRangesSchema = v.array(RangeSchema)

export type AnomalyDetectorExcludedTimeRanges = v.InferOutput<
  typeof AnomalyDetectorExcludedTimeRangesSchema
>

export const AnomalyDetectorMetricTimezoneSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.maxCodePoints(50),
)

export type AnomalyDetectorMetricTimezone = v.InferOutput<
  typeof AnomalyDetectorMetricTimezoneSchema
>

export const AnomalyDetectorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ExcludedTimeRanges: v.intersect([
        AnomalyDetectorExcludedTimeRangesSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of time ranges to exclude from use when the anomaly detection model is trained. Use this to make sure that events that could cause unusual values for the metric, such as deployments, aren't used when CloudWatch creates the model.",
          ),
        ),
      ]),
      MetricTimezone: v.intersect([
        AnomalyDetectorMetricTimezoneSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time zone to use for the metric. This is useful to enable the model to automatically account for daylight savings time changes if the metric is sensitive to such time changes.</p> <p>To specify a time zone, use the name of the time zone as specified in the standard tz database. For more information, see <a href="https://en.wikipedia.org/wiki/Tz_database">tz database</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
  ),
)

export type AnomalyDetectorConfiguration = v.InferOutput<typeof AnomalyDetectorConfigurationSchema>

export const AnomalyDetectorStateValueSchema = v.picklist([
  'PENDING_TRAINING',
  'TRAINED_INSUFFICIENT_DATA',
  'TRAINED',
])

export type AnomalyDetectorStateValue = v.InferOutput<typeof AnomalyDetectorStateValueSchema>

export const SingleMetricAnomalyDetectorSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.intersect([
        NamespaceSchema,
        v.pipe(
          v.any(),
          v.description('The namespace of the metric to create the anomaly detection model for.'),
        ),
      ]),
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the metric to create the anomaly detection model for.'),
        ),
      ]),
      Dimensions: v.intersect([
        DimensionsSchema,
        v.pipe(
          v.any(),
          v.description('The metric dimensions to create the anomaly detection model for.'),
        ),
      ]),
      Stat: v.intersect([
        AnomalyDetectorMetricStatSchema,
        v.pipe(
          v.any(),
          v.description('The statistic to use for the metric and anomaly detection model.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
  ),
)

export type SingleMetricAnomalyDetector = v.InferOutput<typeof SingleMetricAnomalyDetectorSchema>

export const MetricMathAnomalyDetectorSchema = v.pipe(
  v.partial(
    v.object({
      MetricDataQueries: v.intersect([
        MetricDataQueriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
  ),
)

export type MetricMathAnomalyDetector = v.InferOutput<typeof MetricMathAnomalyDetectorSchema>

export const AnomalyDetectorSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.intersect([
        NamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The namespace of the metric associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Namespace property.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the metric associated with the anomaly detection model.Use SingleMetricAnomalyDetector.MetricName property.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Dimensions: v.intersect([
        DimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metric dimensions associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Dimensions property.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Stat: v.intersect([
        AnomalyDetectorMetricStatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The statistic associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Stat property.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Configuration: v.intersect([
        AnomalyDetectorConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model, and the time zone to use for the metric.',
          ),
        ),
      ]),
      StateValue: v.intersect([
        AnomalyDetectorStateValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the anomaly detector's training. The possible values are <code>TRAINED | PENDING_TRAINING | TRAINED_INSUFFICIENT_DATA</code> ",
          ),
        ),
      ]),
      SingleMetricAnomalyDetector: v.intersect([
        SingleMetricAnomalyDetectorSchema,
        v.pipe(
          v.any(),
          v.description('The CloudWatch metric and statistic for this anomaly detector.'),
        ),
      ]),
      MetricMathAnomalyDetector: v.intersect([
        MetricMathAnomalyDetectorSchema,
        v.pipe(
          v.any(),
          v.description('The CloudWatch metric math expression for this anomaly detector.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An anomaly detection model associated with a particular CloudWatch metric, statistic, or metric math expression. You can use the model to display a band of expected, normal values when the metric is graphed.',
  ),
)

export type AnomalyDetector = v.InferOutput<typeof AnomalyDetectorSchema>

export const AnomalyDetectorsSchema = v.array(AnomalyDetectorSchema)

export type AnomalyDetectors = v.InferOutput<typeof AnomalyDetectorsSchema>

export const DescribeAnomalyDetectorsOutputSchema = v.partial(
  v.object({
    AnomalyDetectors: v.intersect([
      AnomalyDetectorsSchema,
      v.pipe(
        v.any(),
        v.description('The list of anomaly detection models returned by the operation.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeAnomalyDetectorsOutput = v.InferOutput<
  typeof DescribeAnomalyDetectorsOutputSchema
>

export const AnomalyDetectorTypeSchema = v.picklist(['SINGLE_METRIC', 'METRIC_MATH'])

export type AnomalyDetectorType = v.InferOutput<typeof AnomalyDetectorTypeSchema>

export const InsightRuleStateSchema = v.pipe(
  v.string(),
  v.regex(/[\x20-\x7E]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type InsightRuleState = v.InferOutput<typeof InsightRuleStateSchema>

export const InsightRuleSchemaSchema = v.string()

export type InsightRuleSchema = v.InferOutput<typeof InsightRuleSchemaSchema>

export const InsightRuleDefinitionSchema = v.pipe(
  v.string(),
  v.regex(/[\x00-\x7F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type InsightRuleDefinition = v.InferOutput<typeof InsightRuleDefinitionSchema>

export const InsightRuleIsManagedSchema = v.boolean()

export type InsightRuleIsManaged = v.InferOutput<typeof InsightRuleIsManagedSchema>

export const InsightRuleSchema = v.pipe(
  v.object({
    Name: v.intersect([
      InsightRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the rule.')),
    ]),
    State: v.intersect([
      InsightRuleStateSchema,
      v.pipe(v.any(), v.description('Indicates whether the rule is enabled or disabled.')),
    ]),
    Schema: v.intersect([
      InsightRuleSchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          'For rules that you create, this is always <code>{"Name": "CloudWatchLogRule", "Version": 1}</code>. For managed rules, this is <code>{"Name": "ServiceLogRule", "Version": 1}</code> ',
        ),
      ),
    ]),
    Definition: v.intersect([
      InsightRuleDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The definition of the rule, as a JSON object. The definition contains the keywords used to define contributors, the value to aggregate on if this rule returns a sum instead of a count, and the filters. For details on the valid syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-RuleSyntax.html">Contributor Insights Rule Syntax</a>.',
        ),
      ),
    ]),
    ManagedRule: v.optional(
      v.intersect([
        InsightRuleIsManagedSchema,
        v.pipe(
          v.any(),
          v.description(' An optional built-in rule that Amazon Web Services manages. '),
        ),
      ]),
    ),
  }),
  v.description(
    'This structure contains the definition for a Contributor Insights rule. For more information about this rule, see<a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html"> Using Constributor Insights to analyze high-cardinality data</a> in the <i>Amazon CloudWatch User Guide</i>.',
  ),
)

export type InsightRule = v.InferOutput<typeof InsightRuleSchema>

export const InsightRulesSchema = v.array(InsightRuleSchema)

export type InsightRules = v.InferOutput<typeof InsightRulesSchema>

export const DescribeInsightRulesOutputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this parameter is present, it is a token that marks the start of the next batch of returned results. ',
        ),
      ),
    ]),
    InsightRules: v.intersect([
      InsightRulesSchema,
      v.pipe(v.any(), v.description('The rules returned by the operation.')),
    ]),
  }),
)

export type DescribeInsightRulesOutput = v.InferOutput<typeof DescribeInsightRulesOutputSchema>

export const DisableInsightRulesOutputSchema = v.partial(
  v.object({
    Failures: v.intersect([
      BatchFailuresSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array listing the rules that could not be disabled. You cannot disable built-in rules.',
        ),
      ),
    ]),
  }),
)

export type DisableInsightRulesOutput = v.InferOutput<typeof DisableInsightRulesOutputSchema>

export const EnableInsightRulesOutputSchema = v.partial(
  v.object({
    Failures: v.intersect([
      BatchFailuresSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array listing the rules that could not be enabled. You cannot disable or enable built-in rules.',
        ),
      ),
    ]),
  }),
)

export type EnableInsightRulesOutput = v.InferOutput<typeof EnableInsightRulesOutputSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DashboardArnSchema = v.string()

export type DashboardArn = v.InferOutput<typeof DashboardArnSchema>

export const DashboardBodySchema = v.string()

export type DashboardBody = v.InferOutput<typeof DashboardBodySchema>

export const GetDashboardOutputSchema = v.partial(
  v.object({
    DashboardArn: v.intersect([
      DashboardArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dashboard.')),
    ]),
    DashboardBody: v.intersect([
      DashboardBodySchema,
      v.pipe(
        v.any(),
        v.description(
          'The detailed information about the dashboard, including what widgets are included and their location on the dashboard. For more information about the <code>DashboardBody</code> syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html">Dashboard Body Structure and Syntax</a>. ',
        ),
      ),
    ]),
    DashboardName: v.intersect([
      DashboardNameSchema,
      v.pipe(v.any(), v.description('The name of the dashboard.')),
    ]),
  }),
)

export type GetDashboardOutput = v.InferOutput<typeof GetDashboardOutputSchema>

export const InsightRuleContributorKeyLabelSchema = v.string()

export type InsightRuleContributorKeyLabel = v.InferOutput<
  typeof InsightRuleContributorKeyLabelSchema
>

export const InsightRuleContributorKeyLabelsSchema = v.array(InsightRuleContributorKeyLabelSchema)

export type InsightRuleContributorKeyLabels = v.InferOutput<
  typeof InsightRuleContributorKeyLabelsSchema
>

export const InsightRuleAggregationStatisticSchema = v.string()

export type InsightRuleAggregationStatistic = v.InferOutput<
  typeof InsightRuleAggregationStatisticSchema
>

export const InsightRuleUnboundDoubleSchema = v.number()

export type InsightRuleUnboundDouble = v.InferOutput<typeof InsightRuleUnboundDoubleSchema>

export const InsightRuleUnboundLongSchema = v.pipe(v.number(), v.integer())

export type InsightRuleUnboundLong = v.InferOutput<typeof InsightRuleUnboundLongSchema>

export const InsightRuleContributorKeySchema = v.string()

export type InsightRuleContributorKey = v.InferOutput<typeof InsightRuleContributorKeySchema>

export const InsightRuleContributorKeysSchema = v.array(InsightRuleContributorKeySchema)

export type InsightRuleContributorKeys = v.InferOutput<typeof InsightRuleContributorKeysSchema>

export const InsightRuleContributorDatapointSchema = v.pipe(
  v.object({
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of the data point.')),
    ]),
    ApproximateValue: v.intersect([
      InsightRuleUnboundDoubleSchema,
      v.pipe(
        v.any(),
        v.description('The approximate value that this contributor added during this timestamp.'),
      ),
    ]),
  }),
  v.description(
    '<p>One data point related to one contributor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_InsightRuleContributor.html">InsightRuleContributor</a>.</p>',
  ),
)

export type InsightRuleContributorDatapoint = v.InferOutput<
  typeof InsightRuleContributorDatapointSchema
>

export const InsightRuleContributorDatapointsSchema = v.array(InsightRuleContributorDatapointSchema)

export type InsightRuleContributorDatapoints = v.InferOutput<
  typeof InsightRuleContributorDatapointsSchema
>

export const InsightRuleContributorSchema = v.pipe(
  v.object({
    Keys: v.intersect([
      InsightRuleContributorKeysSchema,
      v.pipe(
        v.any(),
        v.description(
          'One of the log entry field keywords that is used to define contributors for this rule.',
        ),
      ),
    ]),
    ApproximateAggregateValue: v.intersect([
      InsightRuleUnboundDoubleSchema,
      v.pipe(
        v.any(),
        v.description('An approximation of the aggregate value that comes from this contributor.'),
      ),
    ]),
    Datapoints: v.intersect([
      InsightRuleContributorDatapointsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of the data points where this contributor is present. Only the data points when this contributor appeared are included in the array.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>One of the unique contributors found by a Contributor Insights rule. If the rule contains multiple keys, then a unique contributor is a unique combination of values from all the keys in the rule.</p> <p>If the rule contains a single key, then each unique contributor is each unique value for this key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  ),
)

export type InsightRuleContributor = v.InferOutput<typeof InsightRuleContributorSchema>

export const InsightRuleContributorsSchema = v.array(InsightRuleContributorSchema)

export type InsightRuleContributors = v.InferOutput<typeof InsightRuleContributorsSchema>

export const InsightRuleMetricDatapointSchema = v.pipe(
  v.object({
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of the data point.')),
    ]),
    UniqueContributors: v.optional(
      v.intersect([
        InsightRuleUnboundDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of unique contributors who published data during this timestamp.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          ),
        ),
      ]),
    ),
    MaxContributorValue: v.optional(
      v.intersect([
        InsightRuleUnboundDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum value provided by one contributor during this timestamp. Each timestamp is evaluated separately, so the identity of the max contributor could be different for each timestamp.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          ),
        ),
      ]),
    ),
    SampleCount: v.optional(
      v.intersect([
        InsightRuleUnboundDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of occurrences that matched the rule during this data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          ),
        ),
      ]),
    ),
    Average: v.optional(
      v.intersect([
        InsightRuleUnboundDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The average value from all contributors during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          ),
        ),
      ]),
    ),
    Sum: v.optional(
      v.intersect([
        InsightRuleUnboundDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The sum of the values from all contributors during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          ),
        ),
      ]),
    ),
    Minimum: v.optional(
      v.intersect([
        InsightRuleUnboundDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum value from a single contributor during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          ),
        ),
      ]),
    ),
    Maximum: v.optional(
      v.intersect([
        InsightRuleUnboundDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum value from a single occurence from a single contributor during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>One data point from the metric time series returned in a Contributor Insights rule report.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  ),
)

export type InsightRuleMetricDatapoint = v.InferOutput<typeof InsightRuleMetricDatapointSchema>

export const InsightRuleMetricDatapointsSchema = v.array(InsightRuleMetricDatapointSchema)

export type InsightRuleMetricDatapoints = v.InferOutput<typeof InsightRuleMetricDatapointsSchema>

export const GetInsightRuleReportOutputSchema = v.partial(
  v.object({
    KeyLabels: v.intersect([
      InsightRuleContributorKeyLabelsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of the strings used as the keys for this rule. The keys are the dimensions used to classify contributors. If the rule contains more than one key, then each unique combination of values for the keys is counted as a unique contributor.',
        ),
      ),
    ]),
    AggregationStatistic: v.intersect([
      InsightRuleAggregationStatisticSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether this rule aggregates contributor data by COUNT or SUM.'),
      ),
    ]),
    AggregateValue: v.intersect([
      InsightRuleUnboundDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sum of the values from all individual contributors that match the rule.',
        ),
      ),
    ]),
    ApproximateUniqueCount: v.intersect([
      InsightRuleUnboundLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'An approximate count of the unique contributors found by this rule in this time period.',
        ),
      ),
    ]),
    Contributors: v.intersect([
      InsightRuleContributorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of the unique contributors found by this rule in this time period. If the rule contains multiple keys, each combination of values for the keys counts as a unique contributor.',
        ),
      ),
    ]),
    MetricDatapoints: v.intersect([
      InsightRuleMetricDatapointsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A time series of metric data points that matches the time period in the rule request.',
        ),
      ),
    ]),
  }),
)

export type GetInsightRuleReportOutput = v.InferOutput<typeof GetInsightRuleReportOutputSchema>

export const InsightRuleMetricNameSchema = v.pipe(
  v.string(),
  v.regex(/[\x20-\x7E]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type InsightRuleMetricName = v.InferOutput<typeof InsightRuleMetricNameSchema>

export const TimestampsSchema = v.array(TimestampSchema)

export type Timestamps = v.InferOutput<typeof TimestampsSchema>

export const DatapointValueSchema = v.number()

export type DatapointValue = v.InferOutput<typeof DatapointValueSchema>

export const DatapointValuesSchema = v.array(DatapointValueSchema)

export type DatapointValues = v.InferOutput<typeof DatapointValuesSchema>

export const StatusCodeSchema = v.picklist([
  'Complete',
  'InternalError',
  'PartialData',
  'Forbidden',
])

export type StatusCode = v.InferOutput<typeof StatusCodeSchema>

export const MessageDataCodeSchema = v.string()

export type MessageDataCode = v.InferOutput<typeof MessageDataCodeSchema>

export const MessageDataValueSchema = v.string()

export type MessageDataValue = v.InferOutput<typeof MessageDataValueSchema>

export const MessageDataSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        MessageDataCodeSchema,
        v.pipe(
          v.any(),
          v.description('The error code or status code associated with the message.'),
        ),
      ]),
      Value: v.intersect([
        MessageDataValueSchema,
        v.pipe(v.any(), v.description('The message text.')),
      ]),
    }),
  ),
  v.description(
    '<p>A message returned by the <code>GetMetricData</code>API, including a code and a description.</p> <p>If a cross-Region <code>GetMetricData</code> operation fails with a code of <code>Forbidden</code> and a value of <code>Authentication too complex to retrieve cross region data</code>, you can correct the problem by running the <code>GetMetricData</code> operation in the same Region where the metric data is.</p>',
  ),
)

export type MessageData = v.InferOutput<typeof MessageDataSchema>

export const MetricDataResultMessagesSchema = v.array(MessageDataSchema)

export type MetricDataResultMessages = v.InferOutput<typeof MetricDataResultMessagesSchema>

export const MetricDataResultSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        MetricIdSchema,
        v.pipe(v.any(), v.description('The short name you specified to represent this metric.')),
      ]),
      Label: v.intersect([
        MetricLabelSchema,
        v.pipe(v.any(), v.description('The human-readable label associated with the data.')),
      ]),
      Timestamps: v.intersect([
        TimestampsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamps for the data points, formatted in Unix timestamp format. The number of timestamps always matches the number of values and the value for Timestamps[x] is Values[x].',
          ),
        ),
      ]),
      Values: v.intersect([
        DatapointValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data points for the metric corresponding to <code>Timestamps</code>. The number of values always matches the number of timestamps and the timestamp for Values[x] is Timestamps[x].',
          ),
        ),
      ]),
      StatusCode: v.intersect([
        StatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the returned data. <code>Complete</code> indicates that all data points in the requested time range were returned. <code>PartialData</code> means that an incomplete set of data points were returned. You can use the <code>NextToken</code> value that was returned and repeat your request to get more data points. <code>NextToken</code> is not returned if you are performing a math expression. <code>InternalError</code> indicates that an error occurred. Retry your request using <code>NextToken</code>, if present.',
          ),
        ),
      ]),
      Messages: v.intersect([
        MetricDataResultMessagesSchema,
        v.pipe(
          v.any(),
          v.description('A list of messages with additional information about the data returned.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A <code>GetMetricData</code> call returns an array of <code>MetricDataResult</code> structures. Each of these structures includes the data points for that metric, along with the timestamps of those data points and other identifying information.',
  ),
)

export type MetricDataResult = v.InferOutput<typeof MetricDataResultSchema>

export const MetricDataResultsSchema = v.array(MetricDataResultSchema)

export type MetricDataResults = v.InferOutput<typeof MetricDataResultsSchema>

export const GetMetricDataOutputSchema = v.partial(
  v.object({
    MetricDataResults: v.intersect([
      MetricDataResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metrics that are returned, including the metric name, namespace, and dimensions.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A token that marks the next batch of returned results.')),
    ]),
    Messages: v.intersect([
      MetricDataResultMessagesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains a message about this <code>GetMetricData</code> operation, if the operation results in such a message. An example of a message that might be returned is <code>Maximum number of allowed metrics exceeded</code>. If there is a message, as much of the operation as possible is still executed.</p> <p>A message appears here only if it is related to the global <code>GetMetricData</code> operation. Any message about a specific metric returned by the operation appears in the <code>MetricDataResult</code> object returned for that metric.</p>',
        ),
      ),
    ]),
  }),
)

export type GetMetricDataOutput = v.InferOutput<typeof GetMetricDataOutputSchema>

export const GetMetricDataLabelTimezoneSchema = v.string()

export type GetMetricDataLabelTimezone = v.InferOutput<typeof GetMetricDataLabelTimezoneSchema>

export const DatapointValueMapSchema = v.record(v.string(), DatapointValueSchema)

export type DatapointValueMap = v.InferOutput<typeof DatapointValueMapSchema>

export const DatapointSchema = v.pipe(
  v.partial(
    v.object({
      Timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time stamp used for the data point.')),
      ]),
      SampleCount: v.intersect([
        DatapointValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of metric values that contributed to the aggregate value of this data point.',
          ),
        ),
      ]),
      Average: v.intersect([
        DatapointValueSchema,
        v.pipe(
          v.any(),
          v.description('The average of the metric values that correspond to the data point.'),
        ),
      ]),
      Sum: v.intersect([
        DatapointValueSchema,
        v.pipe(v.any(), v.description('The sum of the metric values for the data point.')),
      ]),
      Minimum: v.intersect([
        DatapointValueSchema,
        v.pipe(v.any(), v.description('The minimum metric value for the data point.')),
      ]),
      Maximum: v.intersect([
        DatapointValueSchema,
        v.pipe(v.any(), v.description('The maximum metric value for the data point.')),
      ]),
      Unit: v.intersect([
        StandardUnitSchema,
        v.pipe(v.any(), v.description('The standard unit for the data point.')),
      ]),
      ExtendedStatistics: v.intersect([
        DatapointValueMapSchema,
        v.pipe(v.any(), v.description('The percentile statistic for the data point.')),
      ]),
    }),
  ),
  v.description('Encapsulates the statistical data that CloudWatch computes from metric data.'),
)

export type Datapoint = v.InferOutput<typeof DatapointSchema>

export const DatapointsSchema = v.array(DatapointSchema)

export type Datapoints = v.InferOutput<typeof DatapointsSchema>

export const GetMetricStatisticsOutputSchema = v.partial(
  v.object({
    Label: v.intersect([
      MetricLabelSchema,
      v.pipe(v.any(), v.description('A label for the specified metric.')),
    ]),
    Datapoints: v.intersect([
      DatapointsSchema,
      v.pipe(v.any(), v.description('The data points for the specified metric.')),
    ]),
  }),
)

export type GetMetricStatisticsOutput = v.InferOutput<typeof GetMetricStatisticsOutputSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const MetricStreamNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type MetricStreamName = v.InferOutput<typeof MetricStreamNameSchema>

export const MetricStreamFilterMetricNamesSchema = v.array(MetricNameSchema)

export type MetricStreamFilterMetricNames = v.InferOutput<
  typeof MetricStreamFilterMetricNamesSchema
>

export const MetricStreamFilterSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.intersect([
        NamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the metric namespace for this filter.</p> <p>The namespace can contain only ASCII printable characters (ASCII range 32 through 126). It must contain at least one non-whitespace character.</p>',
          ),
        ),
      ]),
      MetricNames: v.intersect([
        MetricStreamFilterMetricNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The names of the metrics to either include or exclude from the metric stream. </p> <p>If you omit this parameter, all metrics in the namespace are included or excluded, depending on whether this filter is specified as an exclude filter or an include filter.</p> <p>Each metric name can contain only ASCII printable characters (ASCII range 32 through 126). Each metric name must contain at least one non-whitespace character.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>This structure contains a metric namespace and optionally, a list of metric names, to either include in a metric stream or exclude from a metric stream.</p> <p>A metric stream's filters can include up to 1000 total names. This limit applies to the sum of namespace names and metric names in the filters. For example, this could include 10 metric namespace filters with 99 metrics each, or 20 namespace filters with 49 metrics specified in each filter.</p>",
  ),
)

export type MetricStreamFilter = v.InferOutput<typeof MetricStreamFilterSchema>

export const MetricStreamFiltersSchema = v.array(MetricStreamFilterSchema)

export type MetricStreamFilters = v.InferOutput<typeof MetricStreamFiltersSchema>

export const MetricStreamStateSchema = v.string()

export type MetricStreamState = v.InferOutput<typeof MetricStreamStateSchema>

export const MetricStreamOutputFormatSchema = v.picklist(['json', 'opentelemetry0.7'])

export type MetricStreamOutputFormat = v.InferOutput<typeof MetricStreamOutputFormatSchema>

export const MetricStreamStatisticsMetricSchema = v.pipe(
  v.object({
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(v.any(), v.description('The namespace of the metric.')),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric.')),
    ]),
  }),
  v.description(
    'This object contains the information for one metric that is to be streamed with additional statistics.',
  ),
)

export type MetricStreamStatisticsMetric = v.InferOutput<typeof MetricStreamStatisticsMetricSchema>

export const MetricStreamStatisticsIncludeMetricsSchema = v.array(
  MetricStreamStatisticsMetricSchema,
)

export type MetricStreamStatisticsIncludeMetrics = v.InferOutput<
  typeof MetricStreamStatisticsIncludeMetricsSchema
>

export const MetricStreamStatisticSchema = v.string()

export type MetricStreamStatistic = v.InferOutput<typeof MetricStreamStatisticSchema>

export const MetricStreamStatisticsAdditionalStatisticsSchema = v.array(MetricStreamStatisticSchema)

export type MetricStreamStatisticsAdditionalStatistics = v.InferOutput<
  typeof MetricStreamStatisticsAdditionalStatisticsSchema
>

export const MetricStreamStatisticsConfigurationSchema = v.pipe(
  v.object({
    IncludeMetrics: v.intersect([
      MetricStreamStatisticsIncludeMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of metric name and namespace pairs that stream the additional statistics listed in the value of the <code>AdditionalStatistics</code> parameter. There can be as many as 100 pairs in the array.</p> <p>All metrics that match the combination of metric name and namespace will be streamed with the additional statistics, no matter their dimensions.</p>',
        ),
      ),
    ]),
    AdditionalStatistics: v.intersect([
      MetricStreamStatisticsAdditionalStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of additional statistics that are to be streamed for the metrics listed in the <code>IncludeMetrics</code> array in this structure. This list can include as many as 20 statistics.</p> <p>If the <code>OutputFormat</code> for the stream is <code>opentelemetry0.7</code>, the only valid values are <code>p<i>??</i> </code> percentile statistics such as <code>p90</code>, <code>p99</code> and so on.</p> <p>If the <code>OutputFormat</code> for the stream is <code>json</code>, the valid values include the abbreviations for all of the statistics listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. For example, this includes <code>tm98, </code> <code>wm90</code>, <code>PR(:300)</code>, and so on.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. This structure contains information for one metric that includes additional statistics in the stream. For more information about statistics, see CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>.',
  ),
)

export type MetricStreamStatisticsConfiguration = v.InferOutput<
  typeof MetricStreamStatisticsConfigurationSchema
>

export const MetricStreamStatisticsConfigurationsSchema = v.array(
  MetricStreamStatisticsConfigurationSchema,
)

export type MetricStreamStatisticsConfigurations = v.InferOutput<
  typeof MetricStreamStatisticsConfigurationsSchema
>

export const IncludeLinkedAccountsMetricsSchema = v.boolean()

export type IncludeLinkedAccountsMetrics = v.InferOutput<typeof IncludeLinkedAccountsMetricsSchema>

export const GetMetricStreamOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the metric stream.')),
    ]),
    Name: v.intersect([
      MetricStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the metric stream.')),
    ]),
    IncludeFilters: v.intersect([
      MetricStreamFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this array of metric namespaces is present, then these namespaces are the only metric namespaces that are streamed by this metric stream.',
        ),
      ),
    ]),
    ExcludeFilters: v.intersect([
      MetricStreamFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this array of metric namespaces is present, then these namespaces are the only metric namespaces that are not streamed by this metric stream. In this case, all other metric namespaces in the account are streamed by this metric stream.',
        ),
      ),
    ]),
    FirehoseArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Kinesis Data Firehose delivery stream that is used by this metric stream.',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role that is used by this metric stream.')),
    ]),
    State: v.intersect([
      MetricStreamStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The state of the metric stream. The possible values are <code>running</code> and <code>stopped</code>.',
        ),
      ),
    ]),
    CreationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date that the metric stream was created.')),
    ]),
    LastUpdateDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description("The date of the most recent update to the metric stream's configuration."),
      ),
    ]),
    OutputFormat: v.intersect([
      MetricStreamOutputFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The output format for the stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>. For more information about metric stream output formats, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams-formats.html">Metric streams output formats</a>.',
        ),
      ),
    ]),
    StatisticsConfigurations: v.intersect([
      MetricStreamStatisticsConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Each entry in this array displays information about one or more metrics that include additional statistics in the metric stream. For more information about the additional statistics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. ',
        ),
      ),
    ]),
    IncludeLinkedAccountsMetrics: v.intersect([
      IncludeLinkedAccountsMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this is <code>true</code> and this metric stream is in a monitoring account, then the stream includes metrics from source accounts that the monitoring account is linked to.',
        ),
      ),
    ]),
  }),
)

export type GetMetricStreamOutput = v.InferOutput<typeof GetMetricStreamOutputSchema>

export const MetricWidgetImageSchema = v.string()

export type MetricWidgetImage = v.InferOutput<typeof MetricWidgetImageSchema>

export const GetMetricWidgetImageOutputSchema = v.partial(
  v.object({
    MetricWidgetImage: v.intersect([
      MetricWidgetImageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The image of the graph, in the output format specified. The output is base64-encoded.',
        ),
      ),
    ]),
  }),
)

export type GetMetricWidgetImageOutput = v.InferOutput<typeof GetMetricWidgetImageOutputSchema>

export const LastModifiedSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModified = v.InferOutput<typeof LastModifiedSchema>

export const SizeSchema = v.pipe(v.number(), v.integer())

export type Size = v.InferOutput<typeof SizeSchema>

export const DashboardEntrySchema = v.pipe(
  v.partial(
    v.object({
      DashboardName: v.intersect([
        DashboardNameSchema,
        v.pipe(v.any(), v.description('The name of the dashboard.')),
      ]),
      DashboardArn: v.intersect([
        DashboardArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dashboard.')),
      ]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time stamp of when the dashboard was last modified, either by an API call or through the console. This number is expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
          ),
        ),
      ]),
      Size: v.intersect([
        SizeSchema,
        v.pipe(v.any(), v.description('The size of the dashboard, in bytes.')),
      ]),
    }),
  ),
  v.description('Represents a specific dashboard.'),
)

export type DashboardEntry = v.InferOutput<typeof DashboardEntrySchema>

export const DashboardEntriesSchema = v.array(DashboardEntrySchema)

export type DashboardEntries = v.InferOutput<typeof DashboardEntriesSchema>

export const ListDashboardsOutputSchema = v.partial(
  v.object({
    DashboardEntries: v.intersect([
      DashboardEntriesSchema,
      v.pipe(v.any(), v.description('The list of matching dashboards.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token that marks the start of the next batch of returned results.'),
      ),
    ]),
  }),
)

export type ListDashboardsOutput = v.InferOutput<typeof ListDashboardsOutputSchema>

export const TemplateNameSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z][\-\.\_0-9A-Za-z]{0,126}[0-9A-Za-z]/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TemplateName = v.InferOutput<typeof TemplateNameSchema>

export const ManagedRuleStateSchema = v.pipe(
  v.object({
    RuleName: v.intersect([
      InsightRuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the Contributor Insights rule that contains data for the specified Amazon Web Services resource. ',
        ),
      ),
    ]),
    State: v.intersect([
      InsightRuleStateSchema,
      v.pipe(v.any(), v.description(' Indicates whether the rule is enabled or disabled. ')),
    ]),
  }),
  v.description(' The status of a managed Contributor Insights rule. '),
)

export type ManagedRuleState = v.InferOutput<typeof ManagedRuleStateSchema>

export const ManagedRuleDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      TemplateName: v.intersect([
        TemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The template name for the managed rule. Used to enable managed rules using <code>PutManagedInsightRules</code>. ',
          ),
        ),
      ]),
      ResourceARN: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If a managed rule is enabled, this is the ARN for the related Amazon Web Services resource. ',
          ),
        ),
      ]),
      RuleState: v.intersect([
        ManagedRuleStateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the state of a managed rule. If present, it contains information about the Contributor Insights rule that contains information about the related Amazon Web Services resource. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Contains information about managed Contributor Insights rules, as returned by <code>ListManagedInsightRules</code>. ',
  ),
)

export type ManagedRuleDescription = v.InferOutput<typeof ManagedRuleDescriptionSchema>

export const ManagedRuleDescriptionsSchema = v.array(ManagedRuleDescriptionSchema)

export type ManagedRuleDescriptions = v.InferOutput<typeof ManagedRuleDescriptionsSchema>

export const ListManagedInsightRulesOutputSchema = v.partial(
  v.object({
    ManagedRules: v.intersect([
      ManagedRuleDescriptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The managed rules that are available for the specified Amazon Web Services resource. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Include this value to get the next set of rules if the value was returned by the previous operation. ',
        ),
      ),
    ]),
  }),
)

export type ListManagedInsightRulesOutput = v.InferOutput<
  typeof ListManagedInsightRulesOutputSchema
>

export const MetricStreamEntrySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the metric stream.')),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the metric stream was originally created.')),
      ]),
      LastUpdateDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the configuration of this metric stream was most recently updated.',
          ),
        ),
      ]),
      Name: v.intersect([
        MetricStreamNameSchema,
        v.pipe(v.any(), v.description('The name of the metric stream.')),
      ]),
      FirehoseArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Kinesis Firehose devlivery stream that is used for this metric stream.',
          ),
        ),
      ]),
      State: v.intersect([
        MetricStreamStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of this stream. Valid values are <code>running</code> and <code>stopped</code>.',
          ),
        ),
      ]),
      OutputFormat: v.intersect([
        MetricStreamOutputFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output format of this metric stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('This structure contains the configuration information about one metric stream.'),
)

export type MetricStreamEntry = v.InferOutput<typeof MetricStreamEntrySchema>

export const MetricStreamEntriesSchema = v.array(MetricStreamEntrySchema)

export type MetricStreamEntries = v.InferOutput<typeof MetricStreamEntriesSchema>

export const ListMetricStreamsOutputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that marks the start of the next batch of returned results. You can use this token in a subsequent operation to get the next batch of results.',
        ),
      ),
    ]),
    Entries: v.intersect([
      MetricStreamEntriesSchema,
      v.pipe(v.any(), v.description('The array of metric stream information.')),
    ]),
  }),
)

export type ListMetricStreamsOutput = v.InferOutput<typeof ListMetricStreamsOutputSchema>

export const MetricsSchema = v.array(MetricSchema)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const OwningAccountsSchema = v.array(AccountIdSchema)

export type OwningAccounts = v.InferOutput<typeof OwningAccountsSchema>

export const ListMetricsOutputSchema = v.partial(
  v.object({
    Metrics: v.intersect([
      MetricsSchema,
      v.pipe(v.any(), v.description('The metrics that match your request. ')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token that marks the start of the next batch of returned results. '),
      ),
    ]),
    OwningAccounts: v.intersect([
      OwningAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you are using this operation in a monitoring account, this array contains the account IDs of the source accounts where the metrics in the returned data are from.</p> <p>This field is a 1:1 mapping between each metric that is returned and the ID of the owning account.</p>',
        ),
      ),
    ]),
  }),
)

export type ListMetricsOutput = v.InferOutput<typeof ListMetricsOutputSchema>

export const DimensionFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DimensionNameSchema,
      v.pipe(v.any(), v.description('The dimension name to be matched.')),
    ]),
    Value: v.optional(
      v.intersect([
        DimensionValueSchema,
        v.pipe(v.any(), v.description('The value of the dimension to be matched.')),
      ]),
    ),
  }),
  v.description('Represents filters for a dimension.'),
)

export type DimensionFilter = v.InferOutput<typeof DimensionFilterSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('The value for the specified tag key.')),
    ]),
  }),
  v.description('A key-value pair associated with a CloudWatch resource.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of tag keys and values associated with the resource you specified.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const PutAnomalyDetectorOutputSchema = v.partial(v.object({}))

export type PutAnomalyDetectorOutput = v.InferOutput<typeof PutAnomalyDetectorOutputSchema>

export const LimitExceededFaultSchema = v.any()

export type LimitExceededFault = v.InferOutput<typeof LimitExceededFaultSchema>

export const DataPathSchema = v.string()

export type DataPath = v.InferOutput<typeof DataPathSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const DashboardValidationMessageSchema = v.pipe(
  v.partial(
    v.object({
      DataPath: v.intersect([
        DataPathSchema,
        v.pipe(v.any(), v.description('The data path related to the message.')),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('A message describing the error or warning.')),
      ]),
    }),
  ),
  v.description('An error or warning for the operation.'),
)

export type DashboardValidationMessage = v.InferOutput<typeof DashboardValidationMessageSchema>

export const DashboardValidationMessagesSchema = v.array(DashboardValidationMessageSchema)

export type DashboardValidationMessages = v.InferOutput<typeof DashboardValidationMessagesSchema>

export const PutDashboardOutputSchema = v.partial(
  v.object({
    DashboardValidationMessages: v.intersect([
      DashboardValidationMessagesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If the input for <code>PutDashboard</code> was correct and the dashboard was successfully created or modified, this result is empty.</p> <p>If this result includes only warning messages, then the input was valid enough for the dashboard to be created or modified, but some elements of the dashboard might not render.</p> <p>If this result includes error messages, the input was not valid and the operation failed.</p>',
        ),
      ),
    ]),
  }),
)

export type PutDashboardOutput = v.InferOutput<typeof PutDashboardOutputSchema>

export const DashboardInvalidInputErrorSchema = v.any()

export type DashboardInvalidInputError = v.InferOutput<typeof DashboardInvalidInputErrorSchema>

export const PutInsightRuleOutputSchema = v.partial(v.object({}))

export type PutInsightRuleOutput = v.InferOutput<typeof PutInsightRuleOutputSchema>

export const PutManagedInsightRulesOutputSchema = v.partial(
  v.object({
    Failures: v.intersect([
      BatchFailuresSchema,
      v.pipe(v.any(), v.description(' An array that lists the rules that could not be enabled. ')),
    ]),
  }),
)

export type PutManagedInsightRulesOutput = v.InferOutput<typeof PutManagedInsightRulesOutputSchema>

export const ManagedRuleSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The template name for the managed Contributor Insights rule, as returned by <code>ListManagedInsightRules</code>. ',
        ),
      ),
    ]),
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of key-value pairs that you can associate with a managed Contributor Insights rule. You can associate as many as 50 tags with a rule. Tags can help you organize and categorize your resources. You also can use them to scope user permissions by granting a user permission to access or change only the resources that have certain tag values. To associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission. If you are using this operation to update an existing Contributor Insights rule, any tags that you specify in this parameter are ignored. To change the tags of an existing rule, use <code>TagResource</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    " Contains the information that's required to enable a managed Contributor Insights rule for an Amazon Web Services resource. ",
  ),
)

export type ManagedRule = v.InferOutput<typeof ManagedRuleSchema>

export const StatisticSetSchema = v.pipe(
  v.object({
    SampleCount: v.intersect([
      DatapointValueSchema,
      v.pipe(v.any(), v.description('The number of samples used for the statistic set.')),
    ]),
    Sum: v.intersect([
      DatapointValueSchema,
      v.pipe(v.any(), v.description('The sum of values for the sample set.')),
    ]),
    Minimum: v.intersect([
      DatapointValueSchema,
      v.pipe(v.any(), v.description('The minimum value of the sample set.')),
    ]),
    Maximum: v.intersect([
      DatapointValueSchema,
      v.pipe(v.any(), v.description('The maximum value of the sample set.')),
    ]),
  }),
  v.description('Represents a set of statistics that describes a specific metric. '),
)

export type StatisticSet = v.InferOutput<typeof StatisticSetSchema>

export const ValuesSchema = v.array(DatapointValueSchema)

export type Values = v.InferOutput<typeof ValuesSchema>

export const CountsSchema = v.array(DatapointValueSchema)

export type Counts = v.InferOutput<typeof CountsSchema>

export const StorageResolutionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type StorageResolution = v.InferOutput<typeof StorageResolutionSchema>

export const MetricDatumSchema = v.pipe(
  v.object({
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric.')),
    ]),
    Dimensions: v.optional(
      v.intersect([
        DimensionsSchema,
        v.pipe(v.any(), v.description('The dimensions associated with the metric. ')),
      ]),
    ),
    Timestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the metric data was received, expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
          ),
        ),
      ]),
    ),
    Value: v.optional(
      v.intersect([
        DatapointValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value for the metric.</p> <p>Although the parameter accepts numbers of type Double, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
          ),
        ),
      ]),
    ),
    StatisticValues: v.optional(
      v.intersect([
        StatisticSetSchema,
        v.pipe(v.any(), v.description('The statistical values for the metric.')),
      ]),
    ),
    Values: v.optional(
      v.intersect([
        ValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Array of numbers representing the values for the metric during the period. Each unique value is listed just once in this array, and the corresponding number in the <code>Counts</code> array specifies the number of times that value occurred during the period. You can include up to 150 unique values in each <code>PutMetricData</code> action that specifies a <code>Values</code> array.</p> <p>Although the <code>Values</code> array accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
          ),
        ),
      ]),
    ),
    Counts: v.optional(
      v.intersect([
        CountsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Array of numbers that is used along with the <code>Values</code> array. Each number in the <code>Count</code> array is the number of times the corresponding value in the <code>Values</code> array occurred during the period. </p> <p>If you omit the <code>Counts</code> array, the default of 1 is used as the value for each count. If you include a <code>Counts</code> array, it must include the same amount of values as the <code>Values</code> array.</p>',
          ),
        ),
      ]),
    ),
    Unit: v.optional(
      v.intersect([
        StandardUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, this displays the unit that is used for the metric.</p>',
          ),
        ),
      ]),
    ),
    StorageResolution: v.optional(
      v.intersect([
        StorageResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Valid values are 1 and 60. Setting this to 1 specifies this metric as a high-resolution metric, so that CloudWatch stores the metric with sub-minute resolution down to one second. Setting this to 60 specifies this metric as a regular-resolution metric, which CloudWatch stores at 1-minute resolution. Currently, high resolution is available only for custom metrics. For more information about high-resolution metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>This field is optional, if you do not specify it the default of 60 is used.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Encapsulates the information sent to either create a metric or add new values to be aggregated into an existing metric.',
  ),
)

export type MetricDatum = v.InferOutput<typeof MetricDatumSchema>

export const PutMetricStreamOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the metric stream.')),
    ]),
  }),
)

export type PutMetricStreamOutput = v.InferOutput<typeof PutMetricStreamOutputSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const InvalidFormatFaultSchema = v.any()

export type InvalidFormatFault = v.InferOutput<typeof InvalidFormatFaultSchema>

export const StartMetricStreamsOutputSchema = v.partial(v.object({}))

export type StartMetricStreamsOutput = v.InferOutput<typeof StartMetricStreamsOutputSchema>

export const StopMetricStreamsOutputSchema = v.partial(v.object({}))

export type StopMetricStreamsOutput = v.InferOutput<typeof StopMetricStreamsOutputSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const ActionPrefixSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ActionPrefix = v.InferOutput<typeof ActionPrefixSchema>

export const AlarmNamePrefixSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type AlarmNamePrefix = v.InferOutput<typeof AlarmNamePrefixSchema>

export const AlarmNamesSchema = v.pipe(v.array(AlarmNameSchema), v.maxLength(100))

export type AlarmNames = v.InferOutput<typeof AlarmNamesSchema>

export const AlarmTypesSchema = v.array(AlarmTypeSchema)

export type AlarmTypes = v.InferOutput<typeof AlarmTypesSchema>

export const AnomalyDetectorTypesSchema = v.pipe(v.array(AnomalyDetectorTypeSchema), v.maxLength(2))

export type AnomalyDetectorTypes = v.InferOutput<typeof AnomalyDetectorTypesSchema>

export const DashboardNamePrefixSchema = v.string()

export type DashboardNamePrefix = v.InferOutput<typeof DashboardNamePrefixSchema>

export const DashboardNamesSchema = v.array(DashboardNameSchema)

export type DashboardNames = v.InferOutput<typeof DashboardNamesSchema>

export const DeleteAlarmsInputSchema = v.object({
  AlarmNames: v.intersect([
    AlarmNamesSchema,
    v.pipe(
      v.any(),
      v.description('The alarms to be deleted. Do not enclose the alarm names in quote marks.'),
    ),
  ]),
})

export type DeleteAlarmsInput = v.InferOutput<typeof DeleteAlarmsInputSchema>

export const DeleteAnomalyDetectorInputSchema = v.partial(
  v.object({
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The namespace associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metric name associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Dimensions: v.intersect([
      DimensionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metric dimensions associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Stat: v.intersect([
      AnomalyDetectorMetricStatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The statistic associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    SingleMetricAnomalyDetector: v.intersect([
      SingleMetricAnomalyDetectorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A single metric anomaly detector to be deleted.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMathAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the <code>SingleMetricAnomalyDetector</code> property.</p>',
        ),
      ),
    ]),
    MetricMathAnomalyDetector: v.intersect([
      MetricMathAnomalyDetectorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metric math anomaly detector to be deleted.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the <code>MetricMathAnomalyDetector</code> property.</p>',
        ),
      ),
    ]),
  }),
)

export type DeleteAnomalyDetectorInput = v.InferOutput<typeof DeleteAnomalyDetectorInputSchema>

export const DeleteDashboardsInputSchema = v.object({
  DashboardNames: v.intersect([
    DashboardNamesSchema,
    v.pipe(v.any(), v.description('The dashboards to be deleted. This parameter is required.')),
  ]),
})

export type DeleteDashboardsInput = v.InferOutput<typeof DeleteDashboardsInputSchema>

export const InsightRuleNamesSchema = v.array(InsightRuleNameSchema)

export type InsightRuleNames = v.InferOutput<typeof InsightRuleNamesSchema>

export const DeleteInsightRulesInputSchema = v.object({
  RuleNames: v.intersect([
    InsightRuleNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of the rule names to delete. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
      ),
    ),
  ]),
})

export type DeleteInsightRulesInput = v.InferOutput<typeof DeleteInsightRulesInputSchema>

export const DeleteMetricStreamInputSchema = v.object({
  Name: v.intersect([
    MetricStreamNameSchema,
    v.pipe(v.any(), v.description('The name of the metric stream to delete.')),
  ]),
})

export type DeleteMetricStreamInput = v.InferOutput<typeof DeleteMetricStreamInputSchema>

export const MaxRecordsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxRecords = v.InferOutput<typeof MaxRecordsSchema>

export const ScanBySchema = v.picklist(['TimestampDescending', 'TimestampAscending'])

export type ScanBy = v.InferOutput<typeof ScanBySchema>

export const DescribeAlarmHistoryInputSchema = v.partial(
  v.object({
    AlarmName: v.intersect([
      AlarmNameSchema,
      v.pipe(v.any(), v.description('The name of the alarm.')),
    ]),
    AlarmTypes: v.intersect([
      AlarmTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.',
        ),
      ),
    ]),
    HistoryItemType: v.intersect([
      HistoryItemTypeSchema,
      v.pipe(v.any(), v.description('The type of alarm histories to retrieve.')),
    ]),
    StartDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The starting date to retrieve alarm history.')),
    ]),
    EndDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The ending date to retrieve alarm history.')),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(v.any(), v.description('The maximum number of alarm history records to retrieve.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned by a previous call to indicate that there is more data available.',
        ),
      ),
    ]),
    ScanBy: v.intersect([
      ScanBySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specified whether to return the newest or oldest alarm history first. Specify <code>TimestampDescending</code> to have the newest event history returned first, and specify <code>TimestampAscending</code> to have the oldest history returned first.',
        ),
      ),
    ]),
  }),
)

export type DescribeAlarmHistoryInput = v.InferOutput<typeof DescribeAlarmHistoryInputSchema>

export const DescribeAlarmsForMetricInputSchema = v.object({
  MetricName: v.intersect([
    MetricNameSchema,
    v.pipe(v.any(), v.description('The name of the metric.')),
  ]),
  Namespace: v.intersect([
    NamespaceSchema,
    v.pipe(v.any(), v.description('The namespace of the metric.')),
  ]),
  Statistic: v.optional(
    v.intersect([
      StatisticSchema,
      v.pipe(
        v.any(),
        v.description(
          'The statistic for the metric, other than percentiles. For percentile statistics, use <code>ExtendedStatistics</code>.',
        ),
      ),
    ]),
  ),
  ExtendedStatistic: v.optional(
    v.intersect([
      ExtendedStatisticSchema,
      v.pipe(
        v.any(),
        v.description(
          'The percentile statistic for the metric. Specify a value between p0.0 and p100.',
        ),
      ),
    ]),
  ),
  Dimensions: v.optional(
    v.intersect([
      DimensionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The dimensions associated with the metric. If the metric has any associated dimensions, you must specify them in order for the call to succeed.',
        ),
      ),
    ]),
  ),
  Period: v.optional(
    v.intersect([
      PeriodSchema,
      v.pipe(
        v.any(),
        v.description('The period, in seconds, over which the statistic is applied.'),
      ),
    ]),
  ),
  Unit: v.optional(
    v.intersect([StandardUnitSchema, v.pipe(v.any(), v.description('The unit for the metric.'))]),
  ),
})

export type DescribeAlarmsForMetricInput = v.InferOutput<typeof DescribeAlarmsForMetricInputSchema>

export const DescribeAlarmsInputSchema = v.partial(
  v.object({
    AlarmNames: v.intersect([
      AlarmNamesSchema,
      v.pipe(v.any(), v.description('The names of the alarms to retrieve information about.')),
    ]),
    AlarmNamePrefix: v.intersect([
      AlarmNamePrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An alarm name prefix. If you specify this parameter, you receive information about all alarms that have names that start with this prefix.</p> <p>If this parameter is specified, you cannot specify <code>AlarmNames</code>.</p>',
        ),
      ),
    ]),
    AlarmTypes: v.intersect([
      AlarmTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.',
        ),
      ),
    ]),
    ChildrenOfAlarmName: v.intersect([
      AlarmNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you use this parameter and specify the name of a composite alarm, the operation returns information about the "children" alarms of the alarm you specify. These are the metric alarms and composite alarms referenced in the <code>AlarmRule</code> field of the composite alarm that you specify in <code>ChildrenOfAlarmName</code>. Information about the composite alarm that you name in <code>ChildrenOfAlarmName</code> is not returned.</p> <p>If you specify <code>ChildrenOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the <code>Alarm Name</code>, <code>ARN</code>, <code>StateValue</code> (OK/ALARM/INSUFFICIENT_DATA), and <code>StateUpdatedTimestamp</code> information are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>',
        ),
      ),
    ]),
    ParentsOfAlarmName: v.intersect([
      AlarmNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you use this parameter and specify the name of a metric or composite alarm, the operation returns information about the "parent" alarms of the alarm you specify. These are the composite alarms that have <code>AlarmRule</code> parameters that reference the alarm named in <code>ParentsOfAlarmName</code>. Information about the alarm that you specify in <code>ParentsOfAlarmName</code> is not returned.</p> <p>If you specify <code>ParentsOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the Alarm Name and ARN are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>',
        ),
      ),
    ]),
    StateValue: v.intersect([
      StateValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to receive information only about alarms that are currently in the state that you specify.',
        ),
      ),
    ]),
    ActionPrefix: v.intersect([
      ActionPrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter to filter the results of the operation to only those alarms that use a certain alarm action. For example, you could specify the ARN of an SNS topic to find all alarms that send notifications to that topic.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(v.any(), v.description('The maximum number of alarm descriptions to retrieve.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned by a previous call to indicate that there is more data available.',
        ),
      ),
    ]),
  }),
)

export type DescribeAlarmsInput = v.InferOutput<typeof DescribeAlarmsInputSchema>

export const MaxReturnedResultsCountSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxReturnedResultsCount = v.InferOutput<typeof MaxReturnedResultsCountSchema>

export const DescribeAnomalyDetectorsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use the token returned by the previous operation to request the next page of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxReturnedResultsCountSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return in one operation. The maximum value that you can specify is 100.</p> <p>To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. </p>',
        ),
      ),
    ]),
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Limits the results to only the anomaly detection models that are associated with the specified namespace.',
        ),
      ),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "Limits the results to only the anomaly detection models that are associated with the specified metric name. If there are multiple metrics with this name in different namespaces that have anomaly detection models, they're all returned.",
        ),
      ),
    ]),
    Dimensions: v.intersect([
      DimensionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "Limits the results to only the anomaly detection models that are associated with the specified metric dimensions. If there are multiple metrics that have these dimensions and have anomaly detection models associated, they're all returned.",
        ),
      ),
    ]),
    AnomalyDetectorTypes: v.intersect([
      AnomalyDetectorTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The anomaly detector types to request when using <code>DescribeAnomalyDetectorsInput</code>. If empty, defaults to <code>SINGLE_METRIC</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeAnomalyDetectorsInput = v.InferOutput<
  typeof DescribeAnomalyDetectorsInputSchema
>

export const InsightRuleMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(500),
)

export type InsightRuleMaxResults = v.InferOutput<typeof InsightRuleMaxResultsSchema>

export const DescribeInsightRulesInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Include this value, if it was returned by the previous operation, to get the next set of rules.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      InsightRuleMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in one operation. If you omit this parameter, the default of 500 is used.',
        ),
      ),
    ]),
  }),
)

export type DescribeInsightRulesInput = v.InferOutput<typeof DescribeInsightRulesInputSchema>

export const DimensionFiltersSchema = v.pipe(v.array(DimensionFilterSchema), v.maxLength(10))

export type DimensionFilters = v.InferOutput<typeof DimensionFiltersSchema>

export const DisableAlarmActionsInputSchema = v.object({
  AlarmNames: v.intersect([
    AlarmNamesSchema,
    v.pipe(v.any(), v.description('The names of the alarms.')),
  ]),
})

export type DisableAlarmActionsInput = v.InferOutput<typeof DisableAlarmActionsInputSchema>

export const DisableInsightRulesInputSchema = v.object({
  RuleNames: v.intersect([
    InsightRuleNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of the rule names to disable. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
      ),
    ),
  ]),
})

export type DisableInsightRulesInput = v.InferOutput<typeof DisableInsightRulesInputSchema>

export const EnableAlarmActionsInputSchema = v.object({
  AlarmNames: v.intersect([
    AlarmNamesSchema,
    v.pipe(v.any(), v.description('The names of the alarms.')),
  ]),
})

export type EnableAlarmActionsInput = v.InferOutput<typeof EnableAlarmActionsInputSchema>

export const EnableInsightRulesInputSchema = v.object({
  RuleNames: v.intersect([
    InsightRuleNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of the rule names to enable. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
      ),
    ),
  ]),
})

export type EnableInsightRulesInput = v.InferOutput<typeof EnableInsightRulesInputSchema>

export const ExtendedStatisticsSchema = v.pipe(
  v.array(ExtendedStatisticSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ExtendedStatistics = v.InferOutput<typeof ExtendedStatisticsSchema>

export const GetDashboardInputSchema = v.object({
  DashboardName: v.intersect([
    DashboardNameSchema,
    v.pipe(v.any(), v.description('The name of the dashboard to be described.')),
  ]),
})

export type GetDashboardInput = v.InferOutput<typeof GetDashboardInputSchema>

export const InsightRuleUnboundIntegerSchema = v.pipe(v.number(), v.integer())

export type InsightRuleUnboundInteger = v.InferOutput<typeof InsightRuleUnboundIntegerSchema>

export const InsightRuleMetricListSchema = v.array(InsightRuleMetricNameSchema)

export type InsightRuleMetricList = v.InferOutput<typeof InsightRuleMetricListSchema>

export const InsightRuleOrderBySchema = v.pipe(
  v.string(),
  v.regex(/[\x20-\x7E]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type InsightRuleOrderBy = v.InferOutput<typeof InsightRuleOrderBySchema>

export const GetInsightRuleReportInputSchema = v.object({
  RuleName: v.intersect([
    InsightRuleNameSchema,
    v.pipe(v.any(), v.description('The name of the rule that you want to see data from.')),
  ]),
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "The start time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
      ),
    ),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "The end time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
      ),
    ),
  ]),
  Period: v.intersect([
    PeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        'The period, in seconds, to use for the statistics in the <code>InsightRuleMetricDatapoint</code> results.',
      ),
    ),
  ]),
  MaxContributorCount: v.optional(
    v.intersect([
      InsightRuleUnboundIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of contributors to include in the report. The range is 1 to 100. If you omit this, the default of 10 is used.',
        ),
      ),
    ]),
  ),
  Metrics: v.optional(
    v.intersect([
      InsightRuleMetricListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies which metrics to use for aggregation of contributor values for the report. You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>UniqueContributors</code> -- the number of unique contributors for each data point.</p> </li> <li> <p> <code>MaxContributorValue</code> -- the value of the top contributor for each data point. The identity of the contributor might change for each data point in the graph.</p> <p>If this rule aggregates by COUNT, the top contributor for each data point is the contributor with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is the contributor with the highest sum in the log field specified by the rule's <code>Value</code>, during that period.</p> </li> <li> <p> <code>SampleCount</code> -- the number of data points matched by the rule.</p> </li> <li> <p> <code>Sum</code> -- the sum of the values from all contributors during the time period represented by that data point.</p> </li> <li> <p> <code>Minimum</code> -- the minimum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Maximum</code> -- the maximum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Average</code> -- the average value from all contributors during the time period represented by that data point.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  OrderBy: v.optional(
    v.intersect([
      InsightRuleOrderBySchema,
      v.pipe(
        v.any(),
        v.description(
          'Determines what statistic to use to rank the contributors. Valid values are SUM and MAXIMUM.',
        ),
      ),
    ]),
  ),
})

export type GetInsightRuleReportInput = v.InferOutput<typeof GetInsightRuleReportInputSchema>

export const GetMetricDataMaxDatapointsSchema = v.pipe(v.number(), v.integer())

export type GetMetricDataMaxDatapoints = v.InferOutput<typeof GetMetricDataMaxDatapointsSchema>

export const LabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Timezone: v.intersect([
        GetMetricDataLabelTimezoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone to use for metric data return in this operation. The format is <code>+</code> or <code>-</code> followed by four digits. The first two digits indicate the number of hours ahead or behind of UTC, and the final two digits are the number of minutes. For example, +0130 indicates a time zone that is 1 hour and 30 minutes ahead of UTC. The default is +0000. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels that are associated with returned metrics display the correct time for your time zone. </p> <p>The <code>Timezone</code> value affects a label only if you have a time-based dynamic expression in the label. For more information about dynamic expressions in labels, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
  ),
)

export type LabelOptions = v.InferOutput<typeof LabelOptionsSchema>

export const GetMetricDataInputSchema = v.object({
  MetricDataQueries: v.intersect([
    MetricDataQueriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The metric queries to be returned. A single <code>GetMetricData</code> call can include as many as 500 <code>MetricDataQuery</code> structures. Each of these structures can specify either a metric to retrieve, a Metrics Insights query, or a math expression to perform on retrieved data. ',
      ),
    ),
  ]),
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The time stamp indicating the earliest data to be returned.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. </p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>StartTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>StartTime</code>.</p>",
      ),
    ),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The time stamp indicating the latest data to be returned.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp.</p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>EndTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>EndTime</code>.</p>",
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Include this value, if it was returned by the previous <code>GetMetricData</code> operation, to get the next set of data points.',
        ),
      ),
    ]),
  ),
  ScanBy: v.optional(
    v.intersect([
      ScanBySchema,
      v.pipe(
        v.any(),
        v.description(
          'The order in which data points should be returned. <code>TimestampDescending</code> returns the newest data first and paginates when the <code>MaxDatapoints</code> limit is reached. <code>TimestampAscending</code> returns the oldest data first and paginates when the <code>MaxDatapoints</code> limit is reached.',
        ),
      ),
    ]),
  ),
  MaxDatapoints: v.optional(
    v.intersect([
      GetMetricDataMaxDatapointsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of data points the request should return before paginating. If you omit this, the default of 100,800 is used.',
        ),
      ),
    ]),
  ),
  LabelOptions: v.optional(
    v.intersect([
      LabelOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels of returned data display the correct time for your time zone. ',
        ),
      ),
    ]),
  ),
})

export type GetMetricDataInput = v.InferOutput<typeof GetMetricDataInputSchema>

export const StatisticsSchema = v.pipe(v.array(StatisticSchema), v.minLength(1), v.maxLength(5))

export type Statistics = v.InferOutput<typeof StatisticsSchema>

export const GetMetricStatisticsInputSchema = v.object({
  Namespace: v.intersect([
    NamespaceSchema,
    v.pipe(v.any(), v.description('The namespace of the metric, with or without spaces.')),
  ]),
  MetricName: v.intersect([
    MetricNameSchema,
    v.pipe(v.any(), v.description('The name of the metric, with or without spaces.')),
  ]),
  Dimensions: v.optional(
    v.intersect([
      DimensionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The dimensions. If the metric contains multiple dimensions, you must include a value for each dimension. CloudWatch treats each unique combination of dimensions as a separate metric. If a specific combination of dimensions was not published, you can\'t retrieve statistics for it. You must specify the same dimensions that were used when the metrics were created. For an example, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#dimension-combinations">Dimension Combinations</a> in the <i>Amazon CloudWatch User Guide</i>. For more information about specifying dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.',
        ),
      ),
    ]),
  ),
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The time stamp that determines the first data point to return. Start times are evaluated relative to the time that CloudWatch receives the request.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-03T23:00:00Z).</p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p>',
      ),
    ),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The time stamp that determines the last data point to return.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-10T23:00:00Z).</p>',
      ),
    ),
  ]),
  Period: v.intersect([
    PeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
      ),
    ),
  ]),
  Statistics: v.optional(
    v.intersect([
      StatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metric statistics, other than percentile. For percentile statistics, use <code>ExtendedStatistics</code>. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both.',
        ),
      ),
    ]),
  ),
  ExtendedStatistics: v.optional(
    v.intersect([
      ExtendedStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The percentile statistics. Specify values between p0.0 and p100. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both. Percentile statistics are not available for metrics when any of the metric values are negative numbers.',
        ),
      ),
    ]),
  ),
  Unit: v.optional(
    v.intersect([
      StandardUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unit for a given metric. If you omit <code>Unit</code>, all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.',
        ),
      ),
    ]),
  ),
})

export type GetMetricStatisticsInput = v.InferOutput<typeof GetMetricStatisticsInputSchema>

export const GetMetricStreamInputSchema = v.object({
  Name: v.intersect([
    MetricStreamNameSchema,
    v.pipe(v.any(), v.description('The name of the metric stream to retrieve information about.')),
  ]),
})

export type GetMetricStreamInput = v.InferOutput<typeof GetMetricStreamInputSchema>

export const MetricWidgetSchema = v.string()

export type MetricWidget = v.InferOutput<typeof MetricWidgetSchema>

export const OutputFormatSchema = v.string()

export type OutputFormat = v.InferOutput<typeof OutputFormatSchema>

export const GetMetricWidgetImageInputSchema = v.object({
  MetricWidget: v.intersect([
    MetricWidgetSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A JSON string that defines the bitmap graph to be retrieved. The string includes the metrics to include in the graph, statistics, annotations, title, axis limits, and so on. You can include only one <code>MetricWidget</code> parameter in each <code>GetMetricWidgetImage</code> call.</p> <p>For more information about the syntax of <code>MetricWidget</code> see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Metric-Widget-Structure.html">GetMetricWidgetImage: Metric Widget Structure and Syntax</a>.</p> <p>If any metric on the graph could not load all the requested data points, an orange triangle with an exclamation point appears next to the graph legend.</p>',
      ),
    ),
  ]),
  OutputFormat: v.optional(
    v.intersect([
      OutputFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The format of the resulting image. Only PNG images are supported.</p> <p>The default is <code>png</code>. If you specify <code>png</code>, the API returns an HTTP response with the content-type set to <code>text/xml</code>. The image data is in a <code>MetricWidgetImage</code> field. For example:</p> <p> <code> &lt;GetMetricWidgetImageResponse xmlns=&lt;URLstring&gt;&gt;</code> </p> <p> <code> &lt;GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;MetricWidgetImage&gt;</code> </p> <p> <code> iVBORw0KGgoAAAANSUhEUgAAAlgAAAGQEAYAAAAip...</code> </p> <p> <code> &lt;/MetricWidgetImage&gt;</code> </p> <p> <code> &lt;/GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;ResponseMetadata&gt;</code> </p> <p> <code> &lt;RequestId&gt;6f0d4192-4d42-11e8-82c1-f539a07e0e3b&lt;/RequestId&gt;</code> </p> <p> <code> &lt;/ResponseMetadata&gt;</code> </p> <p> <code>&lt;/GetMetricWidgetImageResponse&gt;</code> </p> <p>The <code>image/png</code> setting is intended only for custom HTTP requests. For most use cases, and all actions using an Amazon Web Services SDK, you should use <code>png</code>. If you specify <code>image/png</code>, the HTTP response has a content-type set to <code>image/png</code>, and the body of the response is a PNG image. </p>',
        ),
      ),
    ]),
  ),
})

export type GetMetricWidgetImageInput = v.InferOutput<typeof GetMetricWidgetImageInputSchema>

export const IncludeLinkedAccountsSchema = v.boolean()

export type IncludeLinkedAccounts = v.InferOutput<typeof IncludeLinkedAccountsSchema>

export const ListDashboardsInputSchema = v.partial(
  v.object({
    DashboardNamePrefix: v.intersect([
      DashboardNamePrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify this parameter, only the dashboards with names starting with the specified string are listed. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, ".", "-", and "_". ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned by a previous call to indicate that there is more data available.',
        ),
      ),
    ]),
  }),
)

export type ListDashboardsInput = v.InferOutput<typeof ListDashboardsInputSchema>

export const ListManagedInsightRulesInputSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Include this value to get the next set of rules if the value was returned by the previous operation. ',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      InsightRuleMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of results to return in one operation. If you omit this parameter, the default number is used. The default number is <code>100</code>. ',
        ),
      ),
    ]),
  ),
})

export type ListManagedInsightRulesInput = v.InferOutput<typeof ListManagedInsightRulesInputSchema>

export const ListMetricStreamsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(500),
)

export type ListMetricStreamsMaxResults = v.InferOutput<typeof ListMetricStreamsMaxResultsSchema>

export const ListMetricStreamsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Include this value, if it was returned by the previous call, to get the next set of metric streams.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ListMetricStreamsMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in one operation.')),
    ]),
  }),
)

export type ListMetricStreamsInput = v.InferOutput<typeof ListMetricStreamsInputSchema>

export const RecentlyActiveSchema = v.literal('PT3H')

export type RecentlyActive = v.InferOutput<typeof RecentlyActiveSchema>

export const ListMetricsInputSchema = v.partial(
  v.object({
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metric namespace to filter against. Only the namespace that matches exactly will be returned.',
        ),
      ),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the metric to filter against. Only the metrics with names that match exactly will be returned.',
        ),
      ),
    ]),
    Dimensions: v.intersect([
      DimensionFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The dimensions to filter against. Only the dimensions that match exactly will be returned.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned by a previous call to indicate that there is more data available.',
        ),
      ),
    ]),
    RecentlyActive: v.intersect([
      RecentlyActiveSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>To filter the results to show only metrics that have had data points published in the past three hours, specify this parameter with a value of <code>PT3H</code>. This is the only valid value for this parameter.</p> <p>The results that are returned are an approximation of the value you specify. There is a low probability that the returned results include metrics with last published data as much as 40 minutes more than the specified time interval.</p>',
        ),
      ),
    ]),
    IncludeLinkedAccounts: v.intersect([
      IncludeLinkedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you are using this operation in a monitoring account, specify <code>true</code> to include metrics from source accounts in the returned data.</p> <p>The default is <code>false</code>.</p>',
        ),
      ),
    ]),
    OwningAccount: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you use this operation in a monitoring account, use this field to return metrics only from one source account. To do so, specify that source account ID in this field, and also specify <code>true</code> for <code>IncludeLinkedAccounts</code>.',
        ),
      ),
    ]),
  }),
)

export type ListMetricsInput = v.InferOutput<typeof ListMetricsInputSchema>

export const ListTagsForResourceInputSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the CloudWatch resource that you want to view tags for.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ManagedRulesSchema = v.array(ManagedRuleSchema)

export type ManagedRules = v.InferOutput<typeof ManagedRulesSchema>

export const MetricDataSchema = v.array(MetricDatumSchema)

export type MetricData = v.InferOutput<typeof MetricDataSchema>

export const MetricStreamNamesSchema = v.array(MetricStreamNameSchema)

export type MetricStreamNames = v.InferOutput<typeof MetricStreamNamesSchema>

export const PutAnomalyDetectorInputSchema = v.partial(
  v.object({
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The namespace of the metric to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the metric to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Dimensions: v.intersect([
      DimensionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metric dimensions to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Stat: v.intersect([
      AnomalyDetectorMetricStatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The statistic to use for the metric and the anomaly detection model.Use SingleMetricAnomalyDetector.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Configuration: v.intersect([
      AnomalyDetectorConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude when training and updating the model. You can specify as many as 10 time ranges.</p> <p>The configuration can also include the time zone to use for the metric.</p>',
        ),
      ),
    ]),
    SingleMetricAnomalyDetector: v.intersect([
      SingleMetricAnomalyDetectorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A single metric anomaly detector to be created.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMatchAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the property <code>SingleMetricAnomalyDetector</code>.</p>',
        ),
      ),
    ]),
    MetricMathAnomalyDetector: v.intersect([
      MetricMathAnomalyDetectorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metric math anomaly detector to be created.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the property <code>MetricMathAnomalyDetector</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type PutAnomalyDetectorInput = v.InferOutput<typeof PutAnomalyDetectorInputSchema>

export const PutCompositeAlarmInputSchema = v.object({
  ActionsEnabled: v.optional(
    v.intersect([
      ActionsEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether actions should be executed during any changes to the alarm state of the composite alarm. The default is <code>TRUE</code>.',
        ),
      ),
    ]),
  ),
  AlarmActions: v.optional(
    v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> | <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i> </code> </p>',
        ),
      ),
    ]),
  ),
  AlarmDescription: v.optional(
    v.intersect([
      AlarmDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the composite alarm.')),
    ]),
  ),
  AlarmName: v.intersect([
    AlarmNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name for the composite alarm. This name must be unique within the Region.',
      ),
    ),
  ]),
  AlarmRule: v.intersect([
    AlarmRuleSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An expression that specifies which other alarms are to be evaluated to determine this composite alarm\'s state. For each alarm that you reference, you designate a function that specifies whether that alarm needs to be in ALARM state, OK state, or INSUFFICIENT_DATA state. You can use operators (AND, OR and NOT) to combine multiple functions in a single expression. You can use parenthesis to logically group the functions in your expression.</p> <p>You can use either alarm names or ARNs to reference the other alarms that are to be evaluated.</p> <p>Functions can include the following:</p> <ul> <li> <p> <code>ALARM("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in ALARM state.</p> </li> <li> <p> <code>OK("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in OK state.</p> </li> <li> <p> <code>INSUFFICIENT_DATA("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in INSUFFICIENT_DATA state.</p> </li> <li> <p> <code>TRUE</code> always evaluates to TRUE.</p> </li> <li> <p> <code>FALSE</code> always evaluates to FALSE.</p> </li> </ul> <p>TRUE and FALSE are useful for testing a complex <code>AlarmRule</code> structure, and for testing your alarm actions.</p> <p>Alarm names specified in <code>AlarmRule</code> can be surrounded with double-quotes ("), but do not have to be.</p> <p>The following are some examples of <code>AlarmRule</code>:</p> <ul> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND ALARM(DiskReadOpsTooHigh)</code> specifies that the composite alarm goes into ALARM state only if both CPUUtilizationTooHigh and DiskReadOpsTooHigh alarms are in ALARM state.</p> </li> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND NOT ALARM(DeploymentInProgress)</code> specifies that the alarm goes to ALARM state if CPUUtilizationTooHigh is in ALARM state and DeploymentInProgress is not in ALARM state. This example reduces alarm noise during a known deployment window.</p> </li> <li> <p> <code>(ALARM(CPUUtilizationTooHigh) OR ALARM(DiskReadOpsTooHigh)) AND OK(NetworkOutTooHigh)</code> goes into ALARM state if CPUUtilizationTooHigh OR DiskReadOpsTooHigh is in ALARM state, and if NetworkOutTooHigh is in OK state. This provides another example of using a composite alarm to prevent noise. This rule ensures that you are not notified with an alarm action on high CPU or disk usage if a known network problem is also occurring.</p> </li> </ul> <p>The <code>AlarmRule</code> can specify as many as 100 "children" alarms. The <code>AlarmRule</code> expression can have as many as 500 elements. Elements are child alarms, TRUE or FALSE statements, and parentheses.</p>',
      ),
    ),
  ]),
  InsufficientDataActions: v.optional(
    v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>',
        ),
      ),
    ]),
  ),
  OKActions: v.optional(
    v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>',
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
          '<p>A list of key-value pairs to associate with the composite alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.</p>',
        ),
      ),
    ]),
  ),
  ActionsSuppressor: v.optional(
    v.intersect([
      AlarmArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Actions will be suppressed if the suppressor alarm is in the <code>ALARM</code> state. <code>ActionsSuppressor</code> can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ',
        ),
      ),
    ]),
  ),
  ActionsSuppressorWaitPeriod: v.optional(
    v.intersect([
      SuppressorPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>WaitPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
        ),
      ),
    ]),
  ),
  ActionsSuppressorExtensionPeriod: v.optional(
    v.intersect([
      SuppressorPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>ExtensionPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
        ),
      ),
    ]),
  ),
})

export type PutCompositeAlarmInput = v.InferOutput<typeof PutCompositeAlarmInputSchema>

export const PutDashboardInputSchema = v.object({
  DashboardName: v.intersect([
    DashboardNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the dashboard. If a dashboard with this name already exists, this call modifies that dashboard, replacing its current contents. Otherwise, a new dashboard is created. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, "-", and "_". This parameter is required.',
      ),
    ),
  ]),
  DashboardBody: v.intersect([
    DashboardBodySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The detailed information about the dashboard in JSON format, including the widgets to include and their location on the dashboard. This parameter is required.</p> <p>For more information about the syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html">Dashboard Body Structure and Syntax</a>.</p>',
      ),
    ),
  ]),
})

export type PutDashboardInput = v.InferOutput<typeof PutDashboardInputSchema>

export const PutInsightRuleInputSchema = v.object({
  RuleName: v.intersect([
    InsightRuleNameSchema,
    v.pipe(v.any(), v.description('A unique name for the rule.')),
  ]),
  RuleState: v.optional(
    v.intersect([
      InsightRuleStateSchema,
      v.pipe(
        v.any(),
        v.description('The state of the rule. Valid values are ENABLED and DISABLED.'),
      ),
    ]),
  ),
  RuleDefinition: v.intersect([
    InsightRuleDefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The definition of the rule, as a JSON object. For details on the valid syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-RuleSyntax.html">Contributor Insights Rule Syntax</a>.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of key-value pairs to associate with the Contributor Insights rule. You can associate as many as 50 tags with a rule.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p> <p>To be able to associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission.</p> <p>If you are using this operation to update an existing Contributor Insights rule, any tags you specify in this parameter are ignored. To change the tags of an existing rule, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a>.</p>',
        ),
      ),
    ]),
  ),
})

export type PutInsightRuleInput = v.InferOutput<typeof PutInsightRuleInputSchema>

export const PutManagedInsightRulesInputSchema = v.object({
  ManagedRules: v.intersect([
    ManagedRulesSchema,
    v.pipe(v.any(), v.description(' A list of <code>ManagedRules</code> to enable. ')),
  ]),
})

export type PutManagedInsightRulesInput = v.InferOutput<typeof PutManagedInsightRulesInputSchema>

export const PutMetricAlarmInputSchema = v.object({
  AlarmName: v.intersect([
    AlarmNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name for the alarm. This name must be unique within the Region.</p> <p>The name must contain only UTF-8 characters, and can't contain ASCII control characters</p>",
      ),
    ),
  ]),
  AlarmDescription: v.optional(
    v.intersect([
      AlarmDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the alarm.')),
    ]),
  ),
  ActionsEnabled: v.optional(
    v.intersect([
      ActionsEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether actions should be executed during any changes to the alarm state. The default is <code>TRUE</code>.',
        ),
      ),
    ]),
  ),
  OKActions: v.optional(
    v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  AlarmActions: v.optional(
    v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  InsufficientDataActions: v.optional(
    v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  MetricName: v.optional(
    v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the metric associated with the alarm. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>If you are creating an alarm based on a math expression, you cannot specify this parameter, or any of the <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters. Instead, you specify all this information in the <code>Metrics</code> array.</p>',
        ),
      ),
    ]),
  ),
  Namespace: v.optional(
    v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The namespace for the metric associated specified in <code>MetricName</code>.',
        ),
      ),
    ]),
  ),
  Statistic: v.optional(
    v.intersect([
      StatisticSchema,
      v.pipe(
        v.any(),
        v.description(
          'The statistic for the metric specified in <code>MetricName</code>, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.',
        ),
      ),
    ]),
  ),
  ExtendedStatistic: v.optional(
    v.intersect([
      ExtendedStatisticSchema,
      v.pipe(
        v.any(),
        v.description(
          'The percentile statistic for the metric specified in <code>MetricName</code>. Specify a value between p0.0 and p100. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.',
        ),
      ),
    ]),
  ),
  Dimensions: v.optional(
    v.intersect([
      DimensionsSchema,
      v.pipe(
        v.any(),
        v.description('The dimensions for the metric specified in <code>MetricName</code>.'),
      ),
    ]),
  ),
  Period: v.optional(
    v.intersect([
      PeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The length, in seconds, used each time the metric specified in <code>MetricName</code> is evaluated. Valid values are 10, 30, and any multiple of 60.</p> <p> <code>Period</code> is required for alarms based on static thresholds. If you are creating an alarm based on a metric math expression, you specify the period for each metric within the objects in the <code>Metrics</code> array.</p> <p>Be sure to specify 10 or 30 only for metrics that are stored by a <code>PutMetricData</code> call with a <code>StorageResolution</code> of 1. If you specify a period of 10 or 30 for a metric that does not have sub-minute resolution, the alarm still attempts to gather data at the period rate that you specify. In this case, it does not receive data for the attempts that do not correspond to a one-minute data resolution, and the alarm might often lapse into INSUFFICENT_DATA status. Specifying 10 or 30 also sets this alarm as a high-resolution alarm, which has a higher charge than other alarms. For more information about pricing, see <a href="https://aws.amazon.com/cloudwatch/pricing/">Amazon CloudWatch Pricing</a>.</p> <p>An alarm\'s total current evaluation period can be no longer than one day, so <code>Period</code> multiplied by <code>EvaluationPeriods</code> cannot be more than 86,400 seconds.</p>',
        ),
      ),
    ]),
  ),
  Unit: v.optional(
    v.intersect([
      StandardUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The unit of measure for the statistic. For example, the units for the Amazon EC2 NetworkIn metric are Bytes because NetworkIn tracks the number of bytes that an instance receives on all network interfaces. You can also specify a unit when you create a custom metric. Units help provide conceptual meaning to your data. Metric data points that specify a unit of measure, such as Percent, are aggregated separately.</p> <p>If you don't specify <code>Unit</code>, CloudWatch retrieves all unit types that have been published for the metric and attempts to evaluate the alarm. Usually, metrics are published with only one unit, so the alarm works as intended.</p> <p>However, if the metric is published with multiple types of units and you don't specify a unit, the alarm's behavior is not defined and it behaves unpredictably.</p> <p>We recommend omitting <code>Unit</code> so that you don't inadvertently specify an incorrect unit that is not published for this metric. Doing so causes the alarm to be stuck in the <code>INSUFFICIENT DATA</code> state.</p>",
        ),
      ),
    ]),
  ),
  EvaluationPeriods: v.intersect([
    EvaluationPeriodsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The number of periods over which data is compared to the specified threshold. If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies that number. If you are setting an "M out of N" alarm, this value is the N.</p> <p>An alarm\'s total current evaluation period can be no longer than one day, so this number multiplied by <code>Period</code> cannot be more than 86,400 seconds.</p>',
      ),
    ),
  ]),
  DatapointsToAlarm: v.optional(
    v.intersect([
      DatapointsToAlarmSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of data points that must be breaching to trigger the alarm. This is used only if you are setting an "M out of N" alarm. In that case, this value is the M. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation">Evaluating an Alarm</a> in the <i>Amazon CloudWatch User Guide</i>.',
        ),
      ),
    ]),
  ),
  Threshold: v.optional(
    v.intersect([
      ThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value against which the specified statistic is compared.</p> <p>This parameter is required for alarms based on static thresholds, but should not be used for alarms based on anomaly detection models.</p>',
        ),
      ),
    ]),
  ),
  ComparisonOperator: v.intersect([
    ComparisonOperatorSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.</p> <p>The values <code>LessThanLowerOrGreaterThanUpperThreshold</code>, <code>LessThanLowerThreshold</code>, and <code>GreaterThanUpperThreshold</code> are used only for alarms based on anomaly detection models.</p>',
      ),
    ),
  ]),
  TreatMissingData: v.optional(
    v.intersect([
      TreatMissingDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Sets how this alarm is to handle missing data points. If <code>TreatMissingData</code> is omitted, the default behavior of <code>missing</code> is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data">Configuring How CloudWatch Alarms Treats Missing Data</a>.</p> <p>Valid Values: <code>breaching | notBreaching | ignore | missing</code> </p> <note> <p>Alarms that evaluate metrics in the <code>AWS/DynamoDB</code> namespace always <code>ignore</code> missing data even if you choose a different option for <code>TreatMissingData</code>. When an <code>AWS/DynamoDB</code> metric has missing data, alarms that evaluate that metric remain in their current state.</p> </note>',
        ),
      ),
    ]),
  ),
  EvaluateLowSampleCountPercentile: v.optional(
    v.intersect([
      EvaluateLowSampleCountPercentileSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Used only for alarms based on percentiles. If you specify <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If you specify <code>evaluate</code> or omit this parameter, the alarm is always evaluated and possibly changes state no matter how many data points are available. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#percentiles-with-low-samples">Percentile-Based CloudWatch Alarms and Low Data Samples</a>.</p> <p>Valid Values: <code>evaluate | ignore</code> </p>',
        ),
      ),
    ]),
  ),
  Metrics: v.optional(
    v.intersect([
      MetricDataQueriesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of <code>MetricDataQuery</code> structures that enable you to create an alarm based on the result of a metric math expression. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>Each item in the <code>Metrics</code> array either retrieves a metric or performs a math expression.</p> <p>One item in the <code>Metrics</code> array is the expression that the alarm watches. You designate this expression by setting <code>ReturnData</code> to true for this object in the array. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDataQuery.html">MetricDataQuery</a>.</p> <p>If you use the <code>Metrics</code> parameter, you cannot include the <code>MetricName</code>, <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters of <code>PutMetricAlarm</code> in the same operation. Instead, you retrieve the metrics you are using in your math expression as part of the <code>Metrics</code> array.</p>',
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
          '<p>A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>If you are using this operation to update an existing alarm, any tags you specify in this parameter are ignored. To change the tags of an existing alarm, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
        ),
      ),
    ]),
  ),
  ThresholdMetricId: v.optional(
    v.intersect([
      MetricIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If this is an alarm based on an anomaly detection model, make this value match the ID of the <code>ANOMALY_DETECTION_BAND</code> function.</p> <p>For an example of how to use this parameter, see the <b>Anomaly Detection Model Alarm</b> example on this page.</p> <p>If your alarm uses this parameter, it cannot have Auto Scaling actions.</p>',
        ),
      ),
    ]),
  ),
})

export type PutMetricAlarmInput = v.InferOutput<typeof PutMetricAlarmInputSchema>

export const PutMetricDataInputSchema = v.object({
  Namespace: v.intersect([
    NamespaceSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The namespace for the metric data. You can use ASCII characters for the namespace, except for control characters which are not supported.</p> <p>To avoid conflicts with Amazon Web Services service namespaces, you should not specify a namespace that begins with <code>AWS/</code> </p>',
      ),
    ),
  ]),
  MetricData: v.intersect([
    MetricDataSchema,
    v.pipe(
      v.any(),
      v.description(
        'The data for the metric. The array can include no more than 1000 metrics per call.',
      ),
    ),
  ]),
})

export type PutMetricDataInput = v.InferOutput<typeof PutMetricDataInputSchema>

export const PutMetricStreamInputSchema = v.object({
  Name: v.intersect([
    MetricStreamNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>If you are creating a new metric stream, this is the name for the new stream. The name must be different than the names of other metric streams in this account and Region.</p> <p>If you are updating a metric stream, specify the name of that stream here.</p> <p>Valid characters are A-Z, a-z, 0-9, "-" and "_".</p>',
      ),
    ),
  ]),
  IncludeFilters: v.optional(
    v.intersect([
      MetricStreamFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you specify this parameter, the stream sends only the metrics from the metric namespaces that you specify here.</p> <p>You cannot include <code>IncludeFilters</code> and <code>ExcludeFilters</code> in the same operation.</p>',
        ),
      ),
    ]),
  ),
  ExcludeFilters: v.optional(
    v.intersect([
      MetricStreamFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you specify this parameter, the stream sends metrics from all metric namespaces except for the namespaces that you specify here.</p> <p>You cannot include <code>ExcludeFilters</code> and <code>IncludeFilters</code> in the same operation.</p>',
        ),
      ),
    ]),
  ),
  FirehoseArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the Amazon Kinesis Data Firehose delivery stream to use for this metric stream. This Amazon Kinesis Data Firehose delivery stream must already exist and must be in the same account as the metric stream.',
      ),
    ),
  ]),
  RoleArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of an IAM role that this metric stream will use to access Amazon Kinesis Data Firehose resources. This IAM role must already exist and must be in the same account as the metric stream. This IAM role must include the following permissions:</p> <ul> <li> <p>firehose:PutRecord</p> </li> <li> <p>firehose:PutRecordBatch</p> </li> </ul>',
      ),
    ),
  ]),
  OutputFormat: v.intersect([
    MetricStreamOutputFormatSchema,
    v.pipe(
      v.any(),
      v.description(
        'The output format for the stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>. For more information about metric stream output formats, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams-formats.html"> Metric streams output formats</a>.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of key-value pairs to associate with the metric stream. You can associate as many as 50 tags with a metric stream.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>You can use this parameter only when you are creating a new metric stream. If you are using this operation to update an existing metric stream, any tags you specify in this parameter are ignored. To change the tags of an existing metric stream, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
        ),
      ),
    ]),
  ),
  StatisticsConfigurations: v.optional(
    v.intersect([
      MetricStreamStatisticsConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use this parameter to have the metric stream also send additional statistics in the stream. This array can have up to 100 members.</p> <p>For each entry in this array, you specify one or more metrics and the list of additional statistics to stream for those metrics. The additional statistics that you can stream depend on the stream\'s <code>OutputFormat</code>. If the <code>OutputFormat</code> is <code>json</code>, you can stream any additional statistic that is supported by CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. If the <code>OutputFormat</code> is <code>opentelemetry0.7</code>, you can stream percentile statistics such as p95, p99.9, and so on.</p>',
        ),
      ),
    ]),
  ),
  IncludeLinkedAccountsMetrics: v.optional(
    v.intersect([
      IncludeLinkedAccountsMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you are creating a metric stream in a monitoring account, specify <code>true</code> to include metrics from source accounts in the metric stream.',
        ),
      ),
    ]),
  ),
})

export type PutMetricStreamInput = v.InferOutput<typeof PutMetricStreamInputSchema>

export const SetAlarmStateInputSchema = v.object({
  AlarmName: v.intersect([
    AlarmNameSchema,
    v.pipe(v.any(), v.description('The name of the alarm.')),
  ]),
  StateValue: v.intersect([
    StateValueSchema,
    v.pipe(v.any(), v.description('The value of the state.')),
  ]),
  StateReason: v.intersect([
    StateReasonSchema,
    v.pipe(
      v.any(),
      v.description('The reason that this alarm is set to this specific state, in text format.'),
    ),
  ]),
  StateReasonData: v.optional(
    v.intersect([
      StateReasonDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The reason that this alarm is set to this specific state, in JSON format.</p> <p>For SNS or EC2 alarm actions, this is just informational. But for EC2 Auto Scaling or application Auto Scaling alarm actions, the Auto Scaling policy uses the information in this field to take the correct action.</p>',
        ),
      ),
    ]),
  ),
})

export type SetAlarmStateInput = v.InferOutput<typeof SetAlarmStateInputSchema>

export const StartMetricStreamsInputSchema = v.object({
  Names: v.intersect([
    MetricStreamNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The array of the names of metric streams to start streaming.</p> <p>This is an "all or nothing" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will start streaming.</p>',
      ),
    ),
  ]),
})

export type StartMetricStreamsInput = v.InferOutput<typeof StartMetricStreamsInputSchema>

export const StopMetricStreamsInputSchema = v.object({
  Names: v.intersect([
    MetricStreamNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The array of the names of metric streams to stop streaming.</p> <p>This is an "all or nothing" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will stop streaming.</p>',
      ),
    ),
  ]),
})

export type StopMetricStreamsInput = v.InferOutput<typeof StopMetricStreamsInputSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceInputSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the CloudWatch resource that you\'re adding tags to.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The list of key-value pairs to associate with the alarm.')),
  ]),
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the CloudWatch resource that you\'re removing tags from.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The list of tag keys to remove from the resource.')),
  ]),
})

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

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

export const getActionDeleteAlarmsHandler = defineHandler({
  query: v.object({
    AlarmNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(AlarmNameSchema),
      v.maxLength(100),
    ),
    Action: v.literal('DeleteAlarms'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDeleteAlarmsHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteAlarms'), Version: v.literal('2010-08-01') }),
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
})

export const getActionDeleteAnomalyDetectorHandler = defineHandler({
  query: v.object({
    Namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Dimensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DimensionSchema),
        v.maxLength(30),
      ),
    ),
    Stat: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\d{1,2}(\.\d{0,10})?|100)|[ou]\d+(\.\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\(((((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?:((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%|((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%:(((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?)\)|(TM|TC|TS|WM|PR)\(((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)):((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?|((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?:(\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))\)/,
        ),
        v.maxCodePoints(50),
      ),
    ),
    SingleMetricAnomalyDetector: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Namespace: v.intersect([
              NamespaceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The namespace of the metric to create the anomaly detection model for.',
                ),
              ),
            ]),
            MetricName: v.intersect([
              MetricNameSchema,
              v.pipe(
                v.any(),
                v.description('The name of the metric to create the anomaly detection model for.'),
              ),
            ]),
            Dimensions: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(DimensionSchema),
                v.maxLength(30),
              ),
              v.pipe(
                v.any(),
                v.description('The metric dimensions to create the anomaly detection model for.'),
              ),
            ]),
            Stat: v.intersect([
              AnomalyDetectorMetricStatSchema,
              v.pipe(
                v.any(),
                v.description('The statistic to use for the metric and anomaly detection model.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
        ),
      ),
    ),
    MetricMathAnomalyDetector: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MetricDataQueries: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      Id: v.intersect([
                        MetricIdSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
                          ),
                        ),
                      ]),
                      MetricStat: v.optional(
                        v.intersect([
                          v.pipe(
                            v.object({
                              Metric: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Namespace: v.intersect([
                                        NamespaceSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description('The namespace of the metric.'),
                                        ),
                                      ]),
                                      MetricName: v.intersect([
                                        MetricNameSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            'The name of the metric. This is a required field.',
                                          ),
                                        ),
                                      ]),
                                      Dimensions: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(DimensionSchema),
                                          v.maxLength(30),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The dimensions for the metric.'),
                                        ),
                                      ]),
                                    }),
                                  ),
                                  v.description('Represents a specific metric.'),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The metric to return, including the metric name, namespace, and dimensions.',
                                  ),
                                ),
                              ]),
                              Period: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 1 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(1),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
                                  ),
                                ),
                              ]),
                              Stat: v.intersect([
                                StatSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
                                  ),
                                ),
                              ]),
                              Unit: v.optional(
                                v.intersect([
                                  StandardUnitSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
                                    ),
                                  ),
                                ]),
                              ),
                            }),
                            v.description(
                              'This structure defines the metric to be returned, along with the statistics, period, and units.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                            ),
                          ),
                        ]),
                      ),
                      Expression: v.optional(
                        v.intersect([
                          MetricExpressionSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                            ),
                          ),
                        ]),
                      ),
                      Label: v.optional(
                        v.intersect([
                          MetricLabelSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
                            ),
                          ),
                        ]),
                      ),
                      ReturnData: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
                            ),
                          ),
                        ]),
                      ),
                      Period: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 1 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(1),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
                            ),
                          ),
                        ]),
                      ),
                      AccountId: v.optional(
                        v.intersect([
                          AccountIdSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
                    ),
                  ),
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
        ),
      ),
    ),
    Action: v.literal('DeleteAnomalyDetector'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDeleteAnomalyDetectorHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteAnomalyDetector'), Version: v.literal('2010-08-01') }),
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
})

export const getActionDeleteDashboardsHandler = defineHandler({
  query: v.object({
    DashboardNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(DashboardNameSchema),
    ),
    Action: v.literal('DeleteDashboards'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDeleteDashboardsHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteDashboards'), Version: v.literal('2010-08-01') }),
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
})

export const getActionDeleteInsightRulesHandler = defineHandler({
  query: v.object({
    RuleNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(InsightRuleNameSchema),
    ),
    Action: v.literal('DeleteInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDeleteInsightRulesHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteInsightRules'), Version: v.literal('2010-08-01') }),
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
})

export const getActionDeleteMetricStreamHandler = defineHandler({
  query: v.object({
    Name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('DeleteMetricStream'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDeleteMetricStreamHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteMetricStream'), Version: v.literal('2010-08-01') }),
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
})

export const getActionDescribeAlarmHistoryHandler = defineHandler({
  query: v.object({
    AlarmName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    AlarmTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlarmTypeSchema),
      ),
    ),
    HistoryItemType: v.optional(v.picklist(['ConfigurationUpdate', 'StateUpdate', 'Action'])),
    StartDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    EndDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    NextToken: v.optional(v.string()),
    ScanBy: v.optional(v.picklist(['TimestampDescending', 'TimestampAscending'])),
    Action: v.literal('DescribeAlarmHistory'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDescribeAlarmHistoryHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAlarmHistory'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionDescribeAlarmsHandler = defineHandler({
  query: v.object({
    AlarmNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlarmNameSchema),
        v.maxLength(100),
      ),
    ),
    AlarmNamePrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    AlarmTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlarmTypeSchema),
      ),
    ),
    ChildrenOfAlarmName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    ParentsOfAlarmName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    StateValue: v.optional(v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA'])),
    ActionPrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAlarms'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDescribeAlarmsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAlarms'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionDescribeAlarmsForMetricHandler = defineHandler({
  query: v.object({
    MetricName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Namespace: v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    Statistic: v.optional(v.picklist(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'])),
    ExtendedStatistic: v.optional(v.string()),
    Dimensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DimensionSchema),
        v.maxLength(30),
      ),
    ),
    Period: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    Unit: v.optional(
      v.picklist([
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
      ]),
    ),
    Action: v.literal('DescribeAlarmsForMetric'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDescribeAlarmsForMetricHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAlarmsForMetric'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionDescribeAnomalyDetectorsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    Namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Dimensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DimensionSchema),
        v.maxLength(30),
      ),
    ),
    AnomalyDetectorTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AnomalyDetectorTypeSchema),
        v.maxLength(2),
      ),
    ),
    Action: v.literal('DescribeAnomalyDetectors'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDescribeAnomalyDetectorsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAnomalyDetectors'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionDescribeInsightRulesHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    Action: v.literal('DescribeInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDescribeInsightRulesHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionDisableAlarmActionsHandler = defineHandler({
  query: v.object({
    AlarmNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(AlarmNameSchema),
      v.maxLength(100),
    ),
    Action: v.literal('DisableAlarmActions'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDisableAlarmActionsHandler = defineHandler({
  query: v.object({ Action: v.literal('DisableAlarmActions'), Version: v.literal('2010-08-01') }),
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
})

export const getActionDisableInsightRulesHandler = defineHandler({
  query: v.object({
    RuleNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(InsightRuleNameSchema),
    ),
    Action: v.literal('DisableInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionDisableInsightRulesHandler = defineHandler({
  query: v.object({ Action: v.literal('DisableInsightRules'), Version: v.literal('2010-08-01') }),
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
})

export const getActionEnableAlarmActionsHandler = defineHandler({
  query: v.object({
    AlarmNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(AlarmNameSchema),
      v.maxLength(100),
    ),
    Action: v.literal('EnableAlarmActions'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionEnableAlarmActionsHandler = defineHandler({
  query: v.object({ Action: v.literal('EnableAlarmActions'), Version: v.literal('2010-08-01') }),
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
})

export const getActionEnableInsightRulesHandler = defineHandler({
  query: v.object({
    RuleNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(InsightRuleNameSchema),
    ),
    Action: v.literal('EnableInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionEnableInsightRulesHandler = defineHandler({
  query: v.object({ Action: v.literal('EnableInsightRules'), Version: v.literal('2010-08-01') }),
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
})

export const getActionGetDashboardHandler = defineHandler({
  query: v.object({
    DashboardName: v.string(),
    Action: v.literal('GetDashboard'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionGetDashboardHandler = defineHandler({
  query: v.object({ Action: v.literal('GetDashboard'), Version: v.literal('2010-08-01') }),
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
})

export const getActionGetInsightRuleReportHandler = defineHandler({
  query: v.object({
    RuleName: v.pipe(v.string(), v.regex(/[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    StartTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    EndTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Period: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    MaxContributorCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Metrics: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(InsightRuleMetricNameSchema),
      ),
    ),
    OrderBy: v.optional(
      v.pipe(v.string(), v.regex(/[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(32)),
    ),
    Action: v.literal('GetInsightRuleReport'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionGetInsightRuleReportHandler = defineHandler({
  query: v.object({ Action: v.literal('GetInsightRuleReport'), Version: v.literal('2010-08-01') }),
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
})

export const getActionGetMetricDataHandler = defineHandler({
  query: v.object({
    MetricDataQueries: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            Id: v.intersect([
              MetricIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
                ),
              ),
            ]),
            MetricStat: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    Metric: v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            Namespace: v.intersect([
                              NamespaceSchema,
                              v.pipe(v.any(), v.description('The namespace of the metric.')),
                            ]),
                            MetricName: v.intersect([
                              MetricNameSchema,
                              v.pipe(
                                v.any(),
                                v.description('The name of the metric. This is a required field.'),
                              ),
                            ]),
                            Dimensions: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(DimensionSchema),
                                v.maxLength(30),
                              ),
                              v.pipe(v.any(), v.description('The dimensions for the metric.')),
                            ]),
                          }),
                        ),
                        v.description('Represents a specific metric.'),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The metric to return, including the metric name, namespace, and dimensions.',
                        ),
                      ),
                    ]),
                    Period: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
                        ),
                      ),
                    ]),
                    Stat: v.intersect([
                      StatSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
                        ),
                      ),
                    ]),
                    Unit: v.optional(
                      v.intersect([
                        StandardUnitSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    'This structure defines the metric to be returned, along with the statistics, period, and units.',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                  ),
                ),
              ]),
            ),
            Expression: v.optional(
              v.intersect([
                MetricExpressionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                  ),
                ),
              ]),
            ),
            Label: v.optional(
              v.intersect([
                MetricLabelSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
                  ),
                ),
              ]),
            ),
            ReturnData: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
                  ),
                ),
              ]),
            ),
            Period: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
                  ),
                ),
              ]),
            ),
            AccountId: v.optional(
              v.intersect([
                AccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
          ),
        ),
      ),
    ),
    StartTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    EndTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    NextToken: v.optional(v.string()),
    ScanBy: v.optional(v.picklist(['TimestampDescending', 'TimestampAscending'])),
    MaxDatapoints: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    LabelOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Timezone: v.intersect([
              GetMetricDataLabelTimezoneSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The time zone to use for metric data return in this operation. The format is <code>+</code> or <code>-</code> followed by four digits. The first two digits indicate the number of hours ahead or behind of UTC, and the final two digits are the number of minutes. For example, +0130 indicates a time zone that is 1 hour and 30 minutes ahead of UTC. The default is +0000. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels that are associated with returned metrics display the correct time for your time zone. </p> <p>The <code>Timezone</code> value affects a label only if you have a time-based dynamic expression in the label. For more information about dynamic expressions in labels, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
        ),
      ),
    ),
    Action: v.literal('GetMetricData'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionGetMetricDataHandler = defineHandler({
  query: v.object({
    MaxDatapoints: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('GetMetricData'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionGetMetricStatisticsHandler = defineHandler({
  query: v.object({
    Namespace: v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    MetricName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Dimensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DimensionSchema),
        v.maxLength(30),
      ),
    ),
    StartTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    EndTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Period: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    Statistics: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StatisticSchema),
        v.minLength(1),
        v.maxLength(5),
      ),
    ),
    ExtendedStatistics: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ExtendedStatisticSchema),
        v.minLength(1),
        v.maxLength(10),
      ),
    ),
    Unit: v.optional(
      v.picklist([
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
      ]),
    ),
    Action: v.literal('GetMetricStatistics'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionGetMetricStatisticsHandler = defineHandler({
  query: v.object({ Action: v.literal('GetMetricStatistics'), Version: v.literal('2010-08-01') }),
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
})

export const getActionGetMetricStreamHandler = defineHandler({
  query: v.object({
    Name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('GetMetricStream'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionGetMetricStreamHandler = defineHandler({
  query: v.object({ Action: v.literal('GetMetricStream'), Version: v.literal('2010-08-01') }),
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
})

export const getActionGetMetricWidgetImageHandler = defineHandler({
  query: v.object({
    MetricWidget: v.string(),
    OutputFormat: v.optional(v.string()),
    Action: v.literal('GetMetricWidgetImage'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionGetMetricWidgetImageHandler = defineHandler({
  query: v.object({ Action: v.literal('GetMetricWidgetImage'), Version: v.literal('2010-08-01') }),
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
})

export const getActionListDashboardsHandler = defineHandler({
  query: v.object({
    DashboardNamePrefix: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListDashboards'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionListDashboardsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListDashboards'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionListManagedInsightRulesHandler = defineHandler({
  query: v.object({
    ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    NextToken: v.optional(v.string()),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    Action: v.literal('ListManagedInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionListManagedInsightRulesHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListManagedInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionListMetricStreamsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    Action: v.literal('ListMetricStreams'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionListMetricStreamsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListMetricStreams'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionListMetricsHandler = defineHandler({
  query: v.object({
    Namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Dimensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DimensionFilterSchema),
        v.maxLength(10),
      ),
    ),
    NextToken: v.optional(v.string()),
    RecentlyActive: v.optional(v.literal('PT3H')),
    IncludeLinkedAccounts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    OwningAccount: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Action: v.literal('ListMetrics'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionListMetricsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListMetrics'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: v.object({
    ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    Action: v.literal('ListTagsForResource'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2010-08-01') }),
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
})

export const getActionPutAnomalyDetectorHandler = defineHandler({
  query: v.object({
    Namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Dimensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DimensionSchema),
        v.maxLength(30),
      ),
    ),
    Stat: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\d{1,2}(\.\d{0,10})?|100)|[ou]\d+(\.\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\(((((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?:((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%|((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%:(((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?)\)|(TM|TC|TS|WM|PR)\(((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)):((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?|((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?:(\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))\)/,
        ),
        v.maxCodePoints(50),
      ),
    ),
    Configuration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ExcludedTimeRanges: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RangeSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "An array of time ranges to exclude from use when the anomaly detection model is trained. Use this to make sure that events that could cause unusual values for the metric, such as deployments, aren't used when CloudWatch creates the model.",
                ),
              ),
            ]),
            MetricTimezone: v.intersect([
              AnomalyDetectorMetricTimezoneSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The time zone to use for the metric. This is useful to enable the model to automatically account for daylight savings time changes if the metric is sensitive to such time changes.</p> <p>To specify a time zone, use the name of the time zone as specified in the standard tz database. For more information, see <a href="https://en.wikipedia.org/wiki/Tz_database">tz database</a>.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
        ),
      ),
    ),
    SingleMetricAnomalyDetector: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Namespace: v.intersect([
              NamespaceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The namespace of the metric to create the anomaly detection model for.',
                ),
              ),
            ]),
            MetricName: v.intersect([
              MetricNameSchema,
              v.pipe(
                v.any(),
                v.description('The name of the metric to create the anomaly detection model for.'),
              ),
            ]),
            Dimensions: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(DimensionSchema),
                v.maxLength(30),
              ),
              v.pipe(
                v.any(),
                v.description('The metric dimensions to create the anomaly detection model for.'),
              ),
            ]),
            Stat: v.intersect([
              AnomalyDetectorMetricStatSchema,
              v.pipe(
                v.any(),
                v.description('The statistic to use for the metric and anomaly detection model.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
        ),
      ),
    ),
    MetricMathAnomalyDetector: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MetricDataQueries: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      Id: v.intersect([
                        MetricIdSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
                          ),
                        ),
                      ]),
                      MetricStat: v.optional(
                        v.intersect([
                          v.pipe(
                            v.object({
                              Metric: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Namespace: v.intersect([
                                        NamespaceSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description('The namespace of the metric.'),
                                        ),
                                      ]),
                                      MetricName: v.intersect([
                                        MetricNameSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            'The name of the metric. This is a required field.',
                                          ),
                                        ),
                                      ]),
                                      Dimensions: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(DimensionSchema),
                                          v.maxLength(30),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The dimensions for the metric.'),
                                        ),
                                      ]),
                                    }),
                                  ),
                                  v.description('Represents a specific metric.'),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The metric to return, including the metric name, namespace, and dimensions.',
                                  ),
                                ),
                              ]),
                              Period: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 1 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(1),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
                                  ),
                                ),
                              ]),
                              Stat: v.intersect([
                                StatSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
                                  ),
                                ),
                              ]),
                              Unit: v.optional(
                                v.intersect([
                                  StandardUnitSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
                                    ),
                                  ),
                                ]),
                              ),
                            }),
                            v.description(
                              'This structure defines the metric to be returned, along with the statistics, period, and units.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                            ),
                          ),
                        ]),
                      ),
                      Expression: v.optional(
                        v.intersect([
                          MetricExpressionSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                            ),
                          ),
                        ]),
                      ),
                      Label: v.optional(
                        v.intersect([
                          MetricLabelSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
                            ),
                          ),
                        ]),
                      ),
                      ReturnData: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
                            ),
                          ),
                        ]),
                      ),
                      Period: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 1 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(1),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
                            ),
                          ),
                        ]),
                      ),
                      AccountId: v.optional(
                        v.intersect([
                          AccountIdSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
                    ),
                  ),
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
        ),
      ),
    ),
    Action: v.literal('PutAnomalyDetector'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutAnomalyDetectorHandler = defineHandler({
  query: v.object({ Action: v.literal('PutAnomalyDetector'), Version: v.literal('2010-08-01') }),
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
})

export const getActionPutCompositeAlarmHandler = defineHandler({
  query: v.object({
    ActionsEnabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    AlarmActions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameSchema),
        v.maxLength(5),
      ),
    ),
    AlarmDescription: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
    AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    AlarmRule: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10240)),
    InsufficientDataActions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameSchema),
        v.maxLength(5),
      ),
    ),
    OKActions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameSchema),
        v.maxLength(5),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    ActionsSuppressor: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))),
    ActionsSuppressorWaitPeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    ActionsSuppressorExtensionPeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('PutCompositeAlarm'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutCompositeAlarmHandler = defineHandler({
  query: v.object({ Action: v.literal('PutCompositeAlarm'), Version: v.literal('2010-08-01') }),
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
})

export const getActionPutDashboardHandler = defineHandler({
  query: v.object({
    DashboardName: v.string(),
    DashboardBody: v.string(),
    Action: v.literal('PutDashboard'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutDashboardHandler = defineHandler({
  query: v.object({ Action: v.literal('PutDashboard'), Version: v.literal('2010-08-01') }),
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
})

export const getActionPutInsightRuleHandler = defineHandler({
  query: v.object({
    RuleName: v.pipe(v.string(), v.regex(/[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    RuleState: v.optional(
      v.pipe(v.string(), v.regex(/[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(32)),
    ),
    RuleDefinition: v.pipe(
      v.string(),
      v.regex(/[\x00-\x7F]+/),
      v.minCodePoints(1),
      v.maxCodePoints(8192),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    Action: v.literal('PutInsightRule'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutInsightRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('PutInsightRule'), Version: v.literal('2010-08-01') }),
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
})

export const getActionPutManagedInsightRulesHandler = defineHandler({
  query: v.object({
    ManagedRules: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            TemplateName: v.intersect([
              TemplateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The template name for the managed Contributor Insights rule, as returned by <code>ListManagedInsightRules</code>. ',
                ),
              ),
            ]),
            ResourceARN: v.intersect([
              AmazonResourceNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
                ),
              ),
            ]),
            Tags: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TagSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    ' A list of key-value pairs that you can associate with a managed Contributor Insights rule. You can associate as many as 50 tags with a rule. Tags can help you organize and categorize your resources. You also can use them to scope user permissions by granting a user permission to access or change only the resources that have certain tag values. To associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission. If you are using this operation to update an existing Contributor Insights rule, any tags that you specify in this parameter are ignored. To change the tags of an existing rule, use <code>TagResource</code>. ',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            " Contains the information that's required to enable a managed Contributor Insights rule for an Amazon Web Services resource. ",
          ),
        ),
      ),
    ),
    Action: v.literal('PutManagedInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutManagedInsightRulesHandler = defineHandler({
  query: v.object({
    Action: v.literal('PutManagedInsightRules'),
    Version: v.literal('2010-08-01'),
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
})

export const getActionPutMetricAlarmHandler = defineHandler({
  query: v.object({
    AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    AlarmDescription: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
    ActionsEnabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    OKActions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameSchema),
        v.maxLength(5),
      ),
    ),
    AlarmActions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameSchema),
        v.maxLength(5),
      ),
    ),
    InsufficientDataActions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameSchema),
        v.maxLength(5),
      ),
    ),
    MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    Statistic: v.optional(v.picklist(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'])),
    ExtendedStatistic: v.optional(v.string()),
    Dimensions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DimensionSchema),
        v.maxLength(30),
      ),
    ),
    Period: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    Unit: v.optional(
      v.picklist([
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
      ]),
    ),
    EvaluationPeriods: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    DatapointsToAlarm: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    Threshold: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    ComparisonOperator: v.picklist([
      'GreaterThanOrEqualToThreshold',
      'GreaterThanThreshold',
      'LessThanThreshold',
      'LessThanOrEqualToThreshold',
      'LessThanLowerOrGreaterThanUpperThreshold',
      'LessThanLowerThreshold',
      'GreaterThanUpperThreshold',
    ]),
    TreatMissingData: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    EvaluateLowSampleCountPercentile: v.optional(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    Metrics: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              Id: v.intersect([
                MetricIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
                  ),
                ),
              ]),
              MetricStat: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      Metric: v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              Namespace: v.intersect([
                                NamespaceSchema,
                                v.pipe(v.any(), v.description('The namespace of the metric.')),
                              ]),
                              MetricName: v.intersect([
                                MetricNameSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The name of the metric. This is a required field.',
                                  ),
                                ),
                              ]),
                              Dimensions: v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(DimensionSchema),
                                  v.maxLength(30),
                                ),
                                v.pipe(v.any(), v.description('The dimensions for the metric.')),
                              ]),
                            }),
                          ),
                          v.description('Represents a specific metric.'),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The metric to return, including the metric name, namespace, and dimensions.',
                          ),
                        ),
                      ]),
                      Period: v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(1),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
                          ),
                        ),
                      ]),
                      Stat: v.intersect([
                        StatSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
                          ),
                        ),
                      ]),
                      Unit: v.optional(
                        v.intersect([
                          StandardUnitSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      'This structure defines the metric to be returned, along with the statistics, period, and units.',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                    ),
                  ),
                ]),
              ),
              Expression: v.optional(
                v.intersect([
                  MetricExpressionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                    ),
                  ),
                ]),
              ),
              Label: v.optional(
                v.intersect([
                  MetricLabelSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
                    ),
                  ),
                ]),
              ),
              ReturnData: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
                    ),
                  ),
                ]),
              ),
              Period: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
                    ),
                  ),
                ]),
              ),
              AccountId: v.optional(
                v.intersect([
                  AccountIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
                    ),
                  ),
                ]),
              ),
            }),
            v.description(
              '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
            ),
          ),
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    ThresholdMetricId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Action: v.literal('PutMetricAlarm'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutMetricAlarmHandler = defineHandler({
  query: v.object({ Action: v.literal('PutMetricAlarm'), Version: v.literal('2010-08-01') }),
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
})

export const getActionPutMetricDataHandler = defineHandler({
  query: v.object({
    Namespace: v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
    MetricData: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            MetricName: v.intersect([
              MetricNameSchema,
              v.pipe(v.any(), v.description('The name of the metric.')),
            ]),
            Dimensions: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(DimensionSchema),
                  v.maxLength(30),
                ),
                v.pipe(v.any(), v.description('The dimensions associated with the metric. ')),
              ]),
            ),
            Timestamp: v.optional(
              v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The time the metric data was received, expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
                  ),
                ),
              ]),
            ),
            Value: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The value for the metric.</p> <p>Although the parameter accepts numbers of type Double, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
                  ),
                ),
              ]),
            ),
            StatisticValues: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    SampleCount: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description('The number of samples used for the statistic set.'),
                      ),
                    ]),
                    Sum: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(v.any(), v.description('The sum of values for the sample set.')),
                    ]),
                    Minimum: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(v.any(), v.description('The minimum value of the sample set.')),
                    ]),
                    Maximum: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(v.any(), v.description('The maximum value of the sample set.')),
                    ]),
                  }),
                  v.description(
                    'Represents a set of statistics that describes a specific metric. ',
                  ),
                ),
                v.pipe(v.any(), v.description('The statistical values for the metric.')),
              ]),
            ),
            Values: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Array of numbers representing the values for the metric during the period. Each unique value is listed just once in this array, and the corresponding number in the <code>Counts</code> array specifies the number of times that value occurred during the period. You can include up to 150 unique values in each <code>PutMetricData</code> action that specifies a <code>Values</code> array.</p> <p>Although the <code>Values</code> array accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
                  ),
                ),
              ]),
            ),
            Counts: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Array of numbers that is used along with the <code>Values</code> array. Each number in the <code>Count</code> array is the number of times the corresponding value in the <code>Values</code> array occurred during the period. </p> <p>If you omit the <code>Counts</code> array, the default of 1 is used as the value for each count. If you include a <code>Counts</code> array, it must include the same amount of values as the <code>Values</code> array.</p>',
                  ),
                ),
              ]),
            ),
            Unit: v.optional(
              v.intersect([
                StandardUnitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, this displays the unit that is used for the metric.</p>',
                  ),
                ),
              ]),
            ),
            StorageResolution: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Valid values are 1 and 60. Setting this to 1 specifies this metric as a high-resolution metric, so that CloudWatch stores the metric with sub-minute resolution down to one second. Setting this to 60 specifies this metric as a regular-resolution metric, which CloudWatch stores at 1-minute resolution. Currently, high resolution is available only for custom metrics. For more information about high-resolution metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>This field is optional, if you do not specify it the default of 60 is used.</p>',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            'Encapsulates the information sent to either create a metric or add new values to be aggregated into an existing metric.',
          ),
        ),
      ),
    ),
    Action: v.literal('PutMetricData'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutMetricDataHandler = defineHandler({
  query: v.object({ Action: v.literal('PutMetricData'), Version: v.literal('2010-08-01') }),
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
})

export const getActionPutMetricStreamHandler = defineHandler({
  query: v.object({
    Name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    IncludeFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Namespace: v.intersect([
                  NamespaceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of the metric namespace for this filter.</p> <p>The namespace can contain only ASCII printable characters (ASCII range 32 through 126). It must contain at least one non-whitespace character.</p>',
                    ),
                  ),
                ]),
                MetricNames: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(MetricNameSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The names of the metrics to either include or exclude from the metric stream. </p> <p>If you omit this parameter, all metrics in the namespace are included or excluded, depending on whether this filter is specified as an exclude filter or an include filter.</p> <p>Each metric name can contain only ASCII printable characters (ASCII range 32 through 126). Each metric name must contain at least one non-whitespace character.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>This structure contains a metric namespace and optionally, a list of metric names, to either include in a metric stream or exclude from a metric stream.</p> <p>A metric stream's filters can include up to 1000 total names. This limit applies to the sum of namespace names and metric names in the filters. For example, this could include 10 metric namespace filters with 99 metrics each, or 20 namespace filters with 49 metrics specified in each filter.</p>",
            ),
          ),
        ),
      ),
    ),
    ExcludeFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Namespace: v.intersect([
                  NamespaceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of the metric namespace for this filter.</p> <p>The namespace can contain only ASCII printable characters (ASCII range 32 through 126). It must contain at least one non-whitespace character.</p>',
                    ),
                  ),
                ]),
                MetricNames: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(MetricNameSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The names of the metrics to either include or exclude from the metric stream. </p> <p>If you omit this parameter, all metrics in the namespace are included or excluded, depending on whether this filter is specified as an exclude filter or an include filter.</p> <p>Each metric name can contain only ASCII printable characters (ASCII range 32 through 126). Each metric name must contain at least one non-whitespace character.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>This structure contains a metric namespace and optionally, a list of metric names, to either include in a metric stream or exclude from a metric stream.</p> <p>A metric stream's filters can include up to 1000 total names. This limit applies to the sum of namespace names and metric names in the filters. For example, this could include 10 metric namespace filters with 99 metrics each, or 20 namespace filters with 49 metrics specified in each filter.</p>",
            ),
          ),
        ),
      ),
    ),
    FirehoseArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    RoleArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    OutputFormat: v.picklist(['json', 'opentelemetry0.7']),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    StatisticsConfigurations: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              IncludeMetrics: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MetricStreamStatisticsMetricSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>An array of metric name and namespace pairs that stream the additional statistics listed in the value of the <code>AdditionalStatistics</code> parameter. There can be as many as 100 pairs in the array.</p> <p>All metrics that match the combination of metric name and namespace will be streamed with the additional statistics, no matter their dimensions.</p>',
                  ),
                ),
              ]),
              AdditionalStatistics: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MetricStreamStatisticSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The list of additional statistics that are to be streamed for the metrics listed in the <code>IncludeMetrics</code> array in this structure. This list can include as many as 20 statistics.</p> <p>If the <code>OutputFormat</code> for the stream is <code>opentelemetry0.7</code>, the only valid values are <code>p<i>??</i> </code> percentile statistics such as <code>p90</code>, <code>p99</code> and so on.</p> <p>If the <code>OutputFormat</code> for the stream is <code>json</code>, the valid values include the abbreviations for all of the statistics listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. For example, this includes <code>tm98, </code> <code>wm90</code>, <code>PR(:300)</code>, and so on.</p>',
                  ),
                ),
              ]),
            }),
            v.description(
              'By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. This structure contains information for one metric that includes additional statistics in the stream. For more information about statistics, see CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>.',
            ),
          ),
        ),
      ),
    ),
    IncludeLinkedAccountsMetrics: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('PutMetricStream'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionPutMetricStreamHandler = defineHandler({
  query: v.object({ Action: v.literal('PutMetricStream'), Version: v.literal('2010-08-01') }),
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
})

export const getActionSetAlarmStateHandler = defineHandler({
  query: v.object({
    AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    StateValue: v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA']),
    StateReason: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1023)),
    StateReasonData: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000))),
    Action: v.literal('SetAlarmState'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionSetAlarmStateHandler = defineHandler({
  query: v.object({ Action: v.literal('SetAlarmState'), Version: v.literal('2010-08-01') }),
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
})

export const getActionStartMetricStreamsHandler = defineHandler({
  query: v.object({
    Names: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(MetricStreamNameSchema),
    ),
    Action: v.literal('StartMetricStreams'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionStartMetricStreamsHandler = defineHandler({
  query: v.object({ Action: v.literal('StartMetricStreams'), Version: v.literal('2010-08-01') }),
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
})

export const getActionStopMetricStreamsHandler = defineHandler({
  query: v.object({
    Names: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(MetricStreamNameSchema),
    ),
    Action: v.literal('StopMetricStreams'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionStopMetricStreamsHandler = defineHandler({
  query: v.object({ Action: v.literal('StopMetricStreams'), Version: v.literal('2010-08-01') }),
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
})

export const getActionTagResourceHandler = defineHandler({
  query: v.object({
    ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
    ),
    Action: v.literal('TagResource'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionTagResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('TagResource'), Version: v.literal('2010-08-01') }),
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
})

export const getActionUntagResourceHandler = defineHandler({
  query: v.object({
    ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
    Action: v.literal('UntagResource'),
    Version: v.literal('2010-08-01'),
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
})

export const postActionUntagResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagResource'), Version: v.literal('2010-08-01') }),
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
})
