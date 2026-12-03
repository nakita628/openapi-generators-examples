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

export const AlarmNameSchema = Type.String({ ref: 'AlarmName', minLength: 1, maxLength: 255 })

export type AlarmName = Static<typeof AlarmNameSchema>

export const ResourceNotFoundSchema = Type.Any({ ref: 'ResourceNotFound' })

export type ResourceNotFound = Static<typeof ResourceNotFoundSchema>

export const DeleteAnomalyDetectorOutputSchema = Type.Object(
  {},
  { ref: 'DeleteAnomalyDetectorOutput' },
)

export type DeleteAnomalyDetectorOutput = Static<typeof DeleteAnomalyDetectorOutputSchema>

export const DimensionNameSchema = Type.String({
  ref: 'DimensionName',
  minLength: 1,
  maxLength: 255,
})

export type DimensionName = Static<typeof DimensionNameSchema>

export const DimensionValueSchema = Type.String({
  ref: 'DimensionValue',
  minLength: 1,
  maxLength: 1024,
})

export type DimensionValue = Static<typeof DimensionValueSchema>

export const DimensionSchema = Type.Object(
  {
    Name: Type.Intersect([
      DimensionNameSchema,
      Type.Any({
        description:
          'The name of the dimension. Dimension names must contain only ASCII characters, must include at least one non-whitespace character, and cannot start with a colon (<code>:</code>). ASCII control characters are not supported as part of dimension names.',
      }),
    ]),
    Value: Type.Intersect([
      DimensionValueSchema,
      Type.Any({
        description:
          'The value of the dimension. Dimension values must contain only ASCII characters and must include at least one non-whitespace character. ASCII control characters are not supported as part of dimension values.',
      }),
    ]),
  },
  {
    ref: 'Dimension',
    description:
      '<p>A dimension is a name/value pair that is part of the identity of a metric. Because dimensions are part of the unique identifier for a metric, whenever you add a unique name/value pair to one of your metrics, you are creating a new variation of that metric. For example, many Amazon EC2 metrics publish <code>InstanceId</code> as a dimension name, and the actual instance ID as the value for that dimension.</p> <p>You can assign up to 30 dimensions to a metric.</p>',
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const NamespaceSchema = Type.String({
  ref: 'Namespace',
  pattern: '[^:].*',
  minLength: 1,
  maxLength: 255,
})

export type Namespace = Static<typeof NamespaceSchema>

export const MetricNameSchema = Type.String({ ref: 'MetricName', minLength: 1, maxLength: 255 })

export type MetricName = Static<typeof MetricNameSchema>

export const DimensionsSchema = Type.Array(DimensionSchema, { ref: 'Dimensions', maxItems: 30 })

export type Dimensions = Static<typeof DimensionsSchema>

export const AnomalyDetectorMetricStatSchema = Type.String({
  ref: 'AnomalyDetectorMetricStat',
  pattern:
    '(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)',
  maxLength: 50,
})

export type AnomalyDetectorMetricStat = Static<typeof AnomalyDetectorMetricStatSchema>

export const MetricIdSchema = Type.String({ ref: 'MetricId', minLength: 1, maxLength: 255 })

export type MetricId = Static<typeof MetricIdSchema>

export const MetricSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([NamespaceSchema, Type.Any({ description: 'The namespace of the metric.' })]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: 'The name of the metric. This is a required field.' }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({ description: 'The dimensions for the metric.' }),
      ]),
    ),
  },
  { ref: 'Metric', description: 'Represents a specific metric.' },
)

export type Metric = Static<typeof MetricSchema>

export const PeriodSchema = Type.Integer({ ref: 'Period', minimum: 1 })

export type Period = Static<typeof PeriodSchema>

export const StatSchema = Type.String({ ref: 'Stat' })

export type Stat = Static<typeof StatSchema>

export const StandardUnitSchema = Type.Union(
  [
    Type.Literal('Seconds'),
    Type.Literal('Microseconds'),
    Type.Literal('Milliseconds'),
    Type.Literal('Bytes'),
    Type.Literal('Kilobytes'),
    Type.Literal('Megabytes'),
    Type.Literal('Gigabytes'),
    Type.Literal('Terabytes'),
    Type.Literal('Bits'),
    Type.Literal('Kilobits'),
    Type.Literal('Megabits'),
    Type.Literal('Gigabits'),
    Type.Literal('Terabits'),
    Type.Literal('Percent'),
    Type.Literal('Count'),
    Type.Literal('Bytes/Second'),
    Type.Literal('Kilobytes/Second'),
    Type.Literal('Megabytes/Second'),
    Type.Literal('Gigabytes/Second'),
    Type.Literal('Terabytes/Second'),
    Type.Literal('Bits/Second'),
    Type.Literal('Kilobits/Second'),
    Type.Literal('Megabits/Second'),
    Type.Literal('Gigabits/Second'),
    Type.Literal('Terabits/Second'),
    Type.Literal('Count/Second'),
    Type.Literal('None'),
  ],
  { ref: 'StandardUnit' },
)

export type StandardUnit = Static<typeof StandardUnitSchema>

export const MetricStatSchema = Type.Object(
  {
    Metric: Type.Intersect([
      MetricSchema,
      Type.Any({
        description: 'The metric to return, including the metric name, namespace, and dimensions.',
      }),
    ]),
    Period: Type.Intersect([
      PeriodSchema,
      Type.Any({
        description:
          '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
      }),
    ]),
    Stat: Type.Intersect([
      StatSchema,
      Type.Any({
        description:
          'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
      }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([
        StandardUnitSchema,
        Type.Any({
          description:
            '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricStat',
    description:
      'This structure defines the metric to be returned, along with the statistics, period, and units.',
  },
)

export type MetricStat = Static<typeof MetricStatSchema>

export const MetricExpressionSchema = Type.String({
  ref: 'MetricExpression',
  minLength: 1,
  maxLength: 2048,
})

export type MetricExpression = Static<typeof MetricExpressionSchema>

export const MetricLabelSchema = Type.String({ ref: 'MetricLabel' })

export type MetricLabel = Static<typeof MetricLabelSchema>

export const ReturnDataSchema = Type.Boolean({ ref: 'ReturnData' })

export type ReturnData = Static<typeof ReturnDataSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', minLength: 1, maxLength: 255 })

export type AccountId = Static<typeof AccountIdSchema>

export const MetricDataQuerySchema = Type.Object(
  {
    Id: Type.Intersect([
      MetricIdSchema,
      Type.Any({
        description:
          'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
      }),
    ]),
    MetricStat: Type.Optional(
      Type.Intersect([
        MetricStatSchema,
        Type.Any({
          description:
            '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
        }),
      ]),
    ),
    Expression: Type.Optional(
      Type.Intersect([
        MetricExpressionSchema,
        Type.Any({
          description:
            '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
        }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        MetricLabelSchema,
        Type.Any({
          description:
            '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
        }),
      ]),
    ),
    ReturnData: Type.Optional(
      Type.Intersect([
        ReturnDataSchema,
        Type.Any({
          description:
            '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
        }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([
        PeriodSchema,
        Type.Any({
          description:
            'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricDataQuery',
    description:
      '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
  },
)

export type MetricDataQuery = Static<typeof MetricDataQuerySchema>

export const MetricDataQueriesSchema = Type.Array(MetricDataQuerySchema, {
  ref: 'MetricDataQueries',
})

export type MetricDataQueries = Static<typeof MetricDataQueriesSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServiceFaultSchema = Type.Any({ ref: 'InternalServiceFault' })

export type InternalServiceFault = Static<typeof InternalServiceFaultSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const MissingRequiredParameterExceptionSchema = Type.Any({
  ref: 'MissingRequiredParameterException',
})

export type MissingRequiredParameterException = Static<
  typeof MissingRequiredParameterExceptionSchema
>

export const InvalidParameterCombinationExceptionSchema = Type.Any({
  ref: 'InvalidParameterCombinationException',
})

export type InvalidParameterCombinationException = Static<
  typeof InvalidParameterCombinationExceptionSchema
>

export const DeleteDashboardsOutputSchema = Type.Object({}, { ref: 'DeleteDashboardsOutput' })

export type DeleteDashboardsOutput = Static<typeof DeleteDashboardsOutputSchema>

export const DashboardNameSchema = Type.String({ ref: 'DashboardName' })

export type DashboardName = Static<typeof DashboardNameSchema>

export const DashboardNotFoundErrorSchema = Type.Any({ ref: 'DashboardNotFoundError' })

export type DashboardNotFoundError = Static<typeof DashboardNotFoundErrorSchema>

export const FailureResourceSchema = Type.String({ ref: 'FailureResource' })

export type FailureResource = Static<typeof FailureResourceSchema>

export const ExceptionTypeSchema = Type.String({ ref: 'ExceptionType' })

export type ExceptionType = Static<typeof ExceptionTypeSchema>

export const FailureCodeSchema = Type.String({ ref: 'FailureCode' })

export type FailureCode = Static<typeof FailureCodeSchema>

export const FailureDescriptionSchema = Type.String({ ref: 'FailureDescription' })

export type FailureDescription = Static<typeof FailureDescriptionSchema>

export const PartialFailureSchema = Type.Object(
  {
    FailureResource: Type.Optional(
      Type.Intersect([
        FailureResourceSchema,
        Type.Any({ description: 'The specified rule that could not be deleted.' }),
      ]),
    ),
    ExceptionType: Type.Optional(
      Type.Intersect([ExceptionTypeSchema, Type.Any({ description: 'The type of error.' })]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([FailureCodeSchema, Type.Any({ description: 'The code of the error.' })]),
    ),
    FailureDescription: Type.Optional(
      Type.Intersect([
        FailureDescriptionSchema,
        Type.Any({ description: 'A description of the error.' }),
      ]),
    ),
  },
  {
    ref: 'PartialFailure',
    description:
      'This array is empty if the API operation was successful for all the rules specified in the request. If the operation could not process one of the rules, the following data is returned for each of those rules.',
  },
)

export type PartialFailure = Static<typeof PartialFailureSchema>

export const BatchFailuresSchema = Type.Array(PartialFailureSchema, { ref: 'BatchFailures' })

export type BatchFailures = Static<typeof BatchFailuresSchema>

export const DeleteInsightRulesOutputSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        BatchFailuresSchema,
        Type.Any({
          description:
            'An array listing the rules that could not be deleted. You cannot delete built-in rules.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteInsightRulesOutput' },
)

export type DeleteInsightRulesOutput = Static<typeof DeleteInsightRulesOutputSchema>

export const InsightRuleNameSchema = Type.String({
  ref: 'InsightRuleName',
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 128,
})

export type InsightRuleName = Static<typeof InsightRuleNameSchema>

export const DeleteMetricStreamOutputSchema = Type.Object({}, { ref: 'DeleteMetricStreamOutput' })

export type DeleteMetricStreamOutput = Static<typeof DeleteMetricStreamOutputSchema>

export const AlarmTypeSchema = Type.Union(
  [Type.Literal('CompositeAlarm'), Type.Literal('MetricAlarm')],
  { ref: 'AlarmType' },
)

export type AlarmType = Static<typeof AlarmTypeSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const HistoryItemTypeSchema = Type.Union(
  [Type.Literal('ConfigurationUpdate'), Type.Literal('StateUpdate'), Type.Literal('Action')],
  { ref: 'HistoryItemType' },
)

export type HistoryItemType = Static<typeof HistoryItemTypeSchema>

export const HistorySummarySchema = Type.String({
  ref: 'HistorySummary',
  minLength: 1,
  maxLength: 255,
})

export type HistorySummary = Static<typeof HistorySummarySchema>

export const HistoryDataSchema = Type.String({ ref: 'HistoryData', minLength: 1, maxLength: 4095 })

export type HistoryData = Static<typeof HistoryDataSchema>

export const AlarmHistoryItemSchema = Type.Object(
  {
    AlarmName: Type.Optional(
      Type.Intersect([
        AlarmNameSchema,
        Type.Any({ description: 'The descriptive name for the alarm.' }),
      ]),
    ),
    AlarmType: Type.Optional(
      Type.Intersect([
        AlarmTypeSchema,
        Type.Any({ description: 'The type of alarm, either metric alarm or composite alarm.' }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp for the alarm history item.' }),
      ]),
    ),
    HistoryItemType: Type.Optional(
      Type.Intersect([
        HistoryItemTypeSchema,
        Type.Any({ description: 'The type of alarm history item.' }),
      ]),
    ),
    HistorySummary: Type.Optional(
      Type.Intersect([
        HistorySummarySchema,
        Type.Any({ description: 'A summary of the alarm history, in text format.' }),
      ]),
    ),
    HistoryData: Type.Optional(
      Type.Intersect([
        HistoryDataSchema,
        Type.Any({ description: 'Data about the alarm, in JSON format.' }),
      ]),
    ),
  },
  { ref: 'AlarmHistoryItem', description: 'Represents the history of a specific alarm.' },
)

export type AlarmHistoryItem = Static<typeof AlarmHistoryItemSchema>

export const AlarmHistoryItemsSchema = Type.Array(AlarmHistoryItemSchema, {
  ref: 'AlarmHistoryItems',
})

export type AlarmHistoryItems = Static<typeof AlarmHistoryItemsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeAlarmHistoryOutputSchema = Type.Object(
  {
    AlarmHistoryItems: Type.Optional(
      Type.Intersect([
        AlarmHistoryItemsSchema,
        Type.Any({ description: 'The alarm histories, in JSON format.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token that marks the start of the next batch of returned results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAlarmHistoryOutput' },
)

export type DescribeAlarmHistoryOutput = Static<typeof DescribeAlarmHistoryOutputSchema>

export const InvalidNextTokenSchema = Type.Any({ ref: 'InvalidNextToken' })

export type InvalidNextToken = Static<typeof InvalidNextTokenSchema>

export const ActionsEnabledSchema = Type.Boolean({ ref: 'ActionsEnabled' })

export type ActionsEnabled = Static<typeof ActionsEnabledSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  minLength: 1,
  maxLength: 1024,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const ResourceListSchema = Type.Array(ResourceNameSchema, {
  ref: 'ResourceList',
  maxItems: 5,
})

export type ResourceList = Static<typeof ResourceListSchema>

export const AlarmArnSchema = Type.String({ ref: 'AlarmArn', minLength: 1, maxLength: 1600 })

export type AlarmArn = Static<typeof AlarmArnSchema>

export const AlarmDescriptionSchema = Type.String({
  ref: 'AlarmDescription',
  minLength: 0,
  maxLength: 1024,
})

export type AlarmDescription = Static<typeof AlarmDescriptionSchema>

export const AlarmRuleSchema = Type.String({ ref: 'AlarmRule', minLength: 1, maxLength: 10240 })

export type AlarmRule = Static<typeof AlarmRuleSchema>

export const StateReasonSchema = Type.String({ ref: 'StateReason', minLength: 0, maxLength: 1023 })

export type StateReason = Static<typeof StateReasonSchema>

export const StateReasonDataSchema = Type.String({
  ref: 'StateReasonData',
  minLength: 0,
  maxLength: 4000,
})

export type StateReasonData = Static<typeof StateReasonDataSchema>

export const StateValueSchema = Type.Union(
  [Type.Literal('OK'), Type.Literal('ALARM'), Type.Literal('INSUFFICIENT_DATA')],
  { ref: 'StateValue' },
)

export type StateValue = Static<typeof StateValueSchema>

export const ActionsSuppressedBySchema = Type.Union(
  [Type.Literal('WaitPeriod'), Type.Literal('ExtensionPeriod'), Type.Literal('Alarm')],
  { ref: 'ActionsSuppressedBy' },
)

export type ActionsSuppressedBy = Static<typeof ActionsSuppressedBySchema>

export const ActionsSuppressedReasonSchema = Type.String({
  ref: 'ActionsSuppressedReason',
  minLength: 0,
  maxLength: 1024,
})

export type ActionsSuppressedReason = Static<typeof ActionsSuppressedReasonSchema>

export const SuppressorPeriodSchema = Type.Integer({ ref: 'SuppressorPeriod' })

export type SuppressorPeriod = Static<typeof SuppressorPeriodSchema>

export const CompositeAlarmSchema = Type.Object(
  {
    ActionsEnabled: Type.Optional(
      Type.Intersect([
        ActionsEnabledSchema,
        Type.Any({
          description:
            'Indicates whether actions should be executed during any changes to the alarm state.',
        }),
      ]),
    ),
    AlarmActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'The actions to execute when this alarm transitions to the ALARM state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    AlarmArn: Type.Optional(
      Type.Intersect([
        AlarmArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      ]),
    ),
    AlarmConfigurationUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp of the last update to the alarm configuration.' }),
      ]),
    ),
    AlarmDescription: Type.Optional(
      Type.Intersect([
        AlarmDescriptionSchema,
        Type.Any({ description: 'The description of the alarm.' }),
      ]),
    ),
    AlarmName: Type.Optional(
      Type.Intersect([AlarmNameSchema, Type.Any({ description: 'The name of the alarm.' })]),
    ),
    AlarmRule: Type.Optional(
      Type.Intersect([
        AlarmRuleSchema,
        Type.Any({ description: 'The rule that this alarm uses to evaluate its alarm state.' }),
      ]),
    ),
    InsufficientDataActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    OKActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'The actions to execute when this alarm transitions to the OK state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        StateReasonSchema,
        Type.Any({ description: 'An explanation for the alarm state, in text format.' }),
      ]),
    ),
    StateReasonData: Type.Optional(
      Type.Intersect([
        StateReasonDataSchema,
        Type.Any({ description: 'An explanation for the alarm state, in JSON format.' }),
      ]),
    ),
    StateUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "Tracks the timestamp of any state update, even if <code>StateValue</code> doesn't change.",
        }),
      ]),
    ),
    StateValue: Type.Optional(
      Type.Intersect([
        StateValueSchema,
        Type.Any({ description: 'The state value for the alarm.' }),
      ]),
    ),
    StateTransitionedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: " The timestamp of the last change to the alarm's <code>StateValue</code>. ",
        }),
      ]),
    ),
    ActionsSuppressedBy: Type.Optional(
      Type.Intersect([
        ActionsSuppressedBySchema,
        Type.Any({
          description:
            ' When the value is <code>ALARM</code>, it means that the actions are suppressed because the suppressor alarm is in <code>ALARM</code> When the value is <code>WaitPeriod</code>, it means that the actions are suppressed because the composite alarm is waiting for the suppressor alarm to go into into the <code>ALARM</code> state. The maximum waiting time is as specified in <code>ActionsSuppressorWaitPeriod</code>. After this time, the composite alarm performs its actions. When the value is <code>ExtensionPeriod</code>, it means that the actions are suppressed because the composite alarm is waiting after the suppressor alarm went out of the <code>ALARM</code> state. The maximum waiting time is as specified in <code>ActionsSuppressorExtensionPeriod</code>. After this time, the composite alarm performs its actions. ',
        }),
      ]),
    ),
    ActionsSuppressedReason: Type.Optional(
      Type.Intersect([
        ActionsSuppressedReasonSchema,
        Type.Any({ description: ' Captures the reason for action suppression. ' }),
      ]),
    ),
    ActionsSuppressor: Type.Optional(
      Type.Intersect([
        AlarmArnSchema,
        Type.Any({
          description:
            ' Actions will be suppressed if the suppressor alarm is in the <code>ALARM</code> state. <code>ActionsSuppressor</code> can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ',
        }),
      ]),
    ),
    ActionsSuppressorWaitPeriod: Type.Optional(
      Type.Intersect([
        SuppressorPeriodSchema,
        Type.Any({
          description:
            '<p> The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>WaitPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
        }),
      ]),
    ),
    ActionsSuppressorExtensionPeriod: Type.Optional(
      Type.Intersect([
        SuppressorPeriodSchema,
        Type.Any({
          description:
            '<p> The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>ExtensionPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'CompositeAlarm', description: 'The details about a composite alarm.' },
)

export type CompositeAlarm = Static<typeof CompositeAlarmSchema>

export const CompositeAlarmsSchema = Type.Array(CompositeAlarmSchema, { ref: 'CompositeAlarms' })

export type CompositeAlarms = Static<typeof CompositeAlarmsSchema>

export const StatisticSchema = Type.Union(
  [
    Type.Literal('SampleCount'),
    Type.Literal('Average'),
    Type.Literal('Sum'),
    Type.Literal('Minimum'),
    Type.Literal('Maximum'),
  ],
  { ref: 'Statistic' },
)

export type Statistic = Static<typeof StatisticSchema>

export const ExtendedStatisticSchema = Type.String({ ref: 'ExtendedStatistic' })

export type ExtendedStatistic = Static<typeof ExtendedStatisticSchema>

export const EvaluationPeriodsSchema = Type.Integer({ ref: 'EvaluationPeriods', minimum: 1 })

export type EvaluationPeriods = Static<typeof EvaluationPeriodsSchema>

export const DatapointsToAlarmSchema = Type.Integer({ ref: 'DatapointsToAlarm', minimum: 1 })

export type DatapointsToAlarm = Static<typeof DatapointsToAlarmSchema>

export const ThresholdSchema = Type.Number({ ref: 'Threshold' })

export type Threshold = Static<typeof ThresholdSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('GreaterThanOrEqualToThreshold'),
    Type.Literal('GreaterThanThreshold'),
    Type.Literal('LessThanThreshold'),
    Type.Literal('LessThanOrEqualToThreshold'),
    Type.Literal('LessThanLowerOrGreaterThanUpperThreshold'),
    Type.Literal('LessThanLowerThreshold'),
    Type.Literal('GreaterThanUpperThreshold'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const TreatMissingDataSchema = Type.String({
  ref: 'TreatMissingData',
  minLength: 1,
  maxLength: 255,
})

export type TreatMissingData = Static<typeof TreatMissingDataSchema>

export const EvaluateLowSampleCountPercentileSchema = Type.String({
  ref: 'EvaluateLowSampleCountPercentile',
  minLength: 1,
  maxLength: 255,
})

export type EvaluateLowSampleCountPercentile = Static<typeof EvaluateLowSampleCountPercentileSchema>

export const EvaluationStateSchema = Type.Literal('PARTIAL_DATA', { ref: 'EvaluationState' })

export type EvaluationState = Static<typeof EvaluationStateSchema>

export const MetricAlarmSchema = Type.Object(
  {
    AlarmName: Type.Optional(
      Type.Intersect([AlarmNameSchema, Type.Any({ description: 'The name of the alarm.' })]),
    ),
    AlarmArn: Type.Optional(
      Type.Intersect([
        AlarmArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      ]),
    ),
    AlarmDescription: Type.Optional(
      Type.Intersect([
        AlarmDescriptionSchema,
        Type.Any({ description: 'The description of the alarm.' }),
      ]),
    ),
    AlarmConfigurationUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp of the last update to the alarm configuration.' }),
      ]),
    ),
    ActionsEnabled: Type.Optional(
      Type.Intersect([
        ActionsEnabledSchema,
        Type.Any({
          description:
            'Indicates whether actions should be executed during any changes to the alarm state.',
        }),
      ]),
    ),
    OKActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'The actions to execute when this alarm transitions to the <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    AlarmActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    InsufficientDataActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    StateValue: Type.Optional(
      Type.Intersect([
        StateValueSchema,
        Type.Any({ description: 'The state value for the alarm.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        StateReasonSchema,
        Type.Any({ description: 'An explanation for the alarm state, in text format.' }),
      ]),
    ),
    StateReasonData: Type.Optional(
      Type.Intersect([
        StateReasonDataSchema,
        Type.Any({ description: 'An explanation for the alarm state, in JSON format.' }),
      ]),
    ),
    StateUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time stamp of the last update to the value of either the <code>StateValue</code> or <code>EvaluationState</code> parameters.',
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            'The name of the metric associated with the alarm, if this is an alarm based on a single metric.',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({ description: 'The namespace of the metric associated with the alarm.' }),
      ]),
    ),
    Statistic: Type.Optional(
      Type.Intersect([
        StatisticSchema,
        Type.Any({
          description:
            'The statistic for the metric associated with the alarm, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>.',
        }),
      ]),
    ),
    ExtendedStatistic: Type.Optional(
      Type.Intersect([
        ExtendedStatisticSchema,
        Type.Any({
          description:
            'The percentile statistic for the metric associated with the alarm. Specify a value between p0.0 and p100.',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({ description: 'The dimensions for the metric associated with the alarm.' }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([
        PeriodSchema,
        Type.Any({ description: 'The period, in seconds, over which the statistic is applied.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        StandardUnitSchema,
        Type.Any({ description: 'The unit of the metric associated with the alarm.' }),
      ]),
    ),
    EvaluationPeriods: Type.Optional(
      Type.Intersect([
        EvaluationPeriodsSchema,
        Type.Any({
          description:
            'The number of periods over which data is compared to the specified threshold.',
        }),
      ]),
    ),
    DatapointsToAlarm: Type.Optional(
      Type.Intersect([
        DatapointsToAlarmSchema,
        Type.Any({
          description: 'The number of data points that must be breaching to trigger the alarm.',
        }),
      ]),
    ),
    Threshold: Type.Optional(
      Type.Intersect([
        ThresholdSchema,
        Type.Any({ description: 'The value to compare with the specified statistic.' }),
      ]),
    ),
    ComparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({
          description:
            'The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.',
        }),
      ]),
    ),
    TreatMissingData: Type.Optional(
      Type.Intersect([
        TreatMissingDataSchema,
        Type.Any({
          description:
            '<p>Sets how this alarm is to handle missing data points. The valid values are <code>breaching</code>, <code>notBreaching</code>, <code>ignore</code>, and <code>missing</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data">Configuring how CloudWatch alarms treat missing data</a>.</p> <p>If this parameter is omitted, the default behavior of <code>missing</code> is used.</p>',
        }),
      ]),
    ),
    EvaluateLowSampleCountPercentile: Type.Optional(
      Type.Intersect([
        EvaluateLowSampleCountPercentileSchema,
        Type.Any({
          description:
            'Used only for alarms based on percentiles. If <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If <code>evaluate</code> or this parameter is not used, the alarm is always evaluated and possibly changes state no matter how many data points are available.',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricDataQueriesSchema,
        Type.Any({
          description:
            'An array of MetricDataQuery structures, used in an alarm based on a metric math expression. Each structure either retrieves a metric or performs a math expression. One item in the Metrics array is the math expression that the alarm watches. This expression by designated by having <code>ReturnData</code> set to true.',
        }),
      ]),
    ),
    ThresholdMetricId: Type.Optional(
      Type.Intersect([
        MetricIdSchema,
        Type.Any({
          description:
            'In an alarm based on an anomaly detection model, this is the ID of the <code>ANOMALY_DETECTION_BAND</code> function used as the threshold for the alarm.',
        }),
      ]),
    ),
    EvaluationState: Type.Optional(
      Type.Intersect([
        EvaluationStateSchema,
        Type.Any({
          description:
            'If the value of this field is <code>PARTIAL_DATA</code>, the alarm is being evaluated based on only partial data. This happens if the query used for the alarm returns more than 10,000 metrics. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Metrics_Insights_Alarm.html">Create alarms on Metrics Insights queries</a>.',
        }),
      ]),
    ),
    StateTransitionedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The date and time that the alarm's <code>StateValue</code> most recently changed.",
        }),
      ]),
    ),
  },
  { ref: 'MetricAlarm', description: 'The details about a metric alarm.' },
)

export type MetricAlarm = Static<typeof MetricAlarmSchema>

export const MetricAlarmsSchema = Type.Array(MetricAlarmSchema, { ref: 'MetricAlarms' })

export type MetricAlarms = Static<typeof MetricAlarmsSchema>

export const DescribeAlarmsOutputSchema = Type.Object(
  {
    CompositeAlarms: Type.Optional(
      Type.Intersect([
        CompositeAlarmsSchema,
        Type.Any({
          description: 'The information about any composite alarms returned by the operation.',
        }),
      ]),
    ),
    MetricAlarms: Type.Optional(
      Type.Intersect([
        MetricAlarmsSchema,
        Type.Any({
          description: 'The information about any metric alarms returned by the operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token that marks the start of the next batch of returned results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAlarmsOutput' },
)

export type DescribeAlarmsOutput = Static<typeof DescribeAlarmsOutputSchema>

export const DescribeAlarmsForMetricOutputSchema = Type.Object(
  {
    MetricAlarms: Type.Optional(
      Type.Intersect([
        MetricAlarmsSchema,
        Type.Any({ description: 'The information for each alarm with the specified metric.' }),
      ]),
    ),
  },
  { ref: 'DescribeAlarmsForMetricOutput' },
)

export type DescribeAlarmsForMetricOutput = Static<typeof DescribeAlarmsForMetricOutputSchema>

export const RangeSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The start time of the range to exclude. The format is <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The end time of the range to exclude. The format is <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
      }),
    ]),
  },
  {
    ref: 'Range',
    description:
      'Specifies one range of days or times to exclude from use for training an anomaly detection model.',
  },
)

export type Range = Static<typeof RangeSchema>

export const AnomalyDetectorExcludedTimeRangesSchema = Type.Array(RangeSchema, {
  ref: 'AnomalyDetectorExcludedTimeRanges',
})

export type AnomalyDetectorExcludedTimeRanges = Static<
  typeof AnomalyDetectorExcludedTimeRangesSchema
>

export const AnomalyDetectorMetricTimezoneSchema = Type.String({
  ref: 'AnomalyDetectorMetricTimezone',
  pattern: '.*',
  maxLength: 50,
})

export type AnomalyDetectorMetricTimezone = Static<typeof AnomalyDetectorMetricTimezoneSchema>

export const AnomalyDetectorConfigurationSchema = Type.Object(
  {
    ExcludedTimeRanges: Type.Optional(
      Type.Intersect([
        AnomalyDetectorExcludedTimeRangesSchema,
        Type.Any({
          description:
            "An array of time ranges to exclude from use when the anomaly detection model is trained. Use this to make sure that events that could cause unusual values for the metric, such as deployments, aren't used when CloudWatch creates the model.",
        }),
      ]),
    ),
    MetricTimezone: Type.Optional(
      Type.Intersect([
        AnomalyDetectorMetricTimezoneSchema,
        Type.Any({
          description:
            '<p>The time zone to use for the metric. This is useful to enable the model to automatically account for daylight savings time changes if the metric is sensitive to such time changes.</p> <p>To specify a time zone, use the name of the time zone as specified in the standard tz database. For more information, see <a href="https://en.wikipedia.org/wiki/Tz_database">tz database</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalyDetectorConfiguration',
    description:
      'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
  },
)

export type AnomalyDetectorConfiguration = Static<typeof AnomalyDetectorConfigurationSchema>

export const AnomalyDetectorStateValueSchema = Type.Union(
  [
    Type.Literal('PENDING_TRAINING'),
    Type.Literal('TRAINED_INSUFFICIENT_DATA'),
    Type.Literal('TRAINED'),
  ],
  { ref: 'AnomalyDetectorStateValue' },
)

export type AnomalyDetectorStateValue = Static<typeof AnomalyDetectorStateValueSchema>

export const SingleMetricAnomalyDetectorSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description: 'The namespace of the metric to create the anomaly detection model for.',
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description: 'The name of the metric to create the anomaly detection model for.',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description: 'The metric dimensions to create the anomaly detection model for.',
        }),
      ]),
    ),
    Stat: Type.Optional(
      Type.Intersect([
        AnomalyDetectorMetricStatSchema,
        Type.Any({
          description: 'The statistic to use for the metric and anomaly detection model.',
        }),
      ]),
    ),
  },
  {
    ref: 'SingleMetricAnomalyDetector',
    description:
      'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
  },
)

export type SingleMetricAnomalyDetector = Static<typeof SingleMetricAnomalyDetectorSchema>

export const MetricMathAnomalyDetectorSchema = Type.Object(
  {
    MetricDataQueries: Type.Optional(
      Type.Intersect([
        MetricDataQueriesSchema,
        Type.Any({
          description:
            'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricMathAnomalyDetector',
    description:
      'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
  },
)

export type MetricMathAnomalyDetector = Static<typeof MetricMathAnomalyDetectorSchema>

export const AnomalyDetectorSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'The namespace of the metric associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Namespace property.',
          deprecated: true,
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            'The name of the metric associated with the anomaly detection model.Use SingleMetricAnomalyDetector.MetricName property.',
          deprecated: true,
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            'The metric dimensions associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Dimensions property.',
          deprecated: true,
        }),
      ]),
    ),
    Stat: Type.Optional(
      Type.Intersect([
        AnomalyDetectorMetricStatSchema,
        Type.Any({
          description:
            'The statistic associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Stat property.',
          deprecated: true,
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        AnomalyDetectorConfigurationSchema,
        Type.Any({
          description:
            'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model, and the time zone to use for the metric.',
        }),
      ]),
    ),
    StateValue: Type.Optional(
      Type.Intersect([
        AnomalyDetectorStateValueSchema,
        Type.Any({
          description:
            "The current status of the anomaly detector's training. The possible values are <code>TRAINED | PENDING_TRAINING | TRAINED_INSUFFICIENT_DATA</code> ",
        }),
      ]),
    ),
    SingleMetricAnomalyDetector: Type.Optional(
      Type.Intersect([
        SingleMetricAnomalyDetectorSchema,
        Type.Any({ description: 'The CloudWatch metric and statistic for this anomaly detector.' }),
      ]),
    ),
    MetricMathAnomalyDetector: Type.Optional(
      Type.Intersect([
        MetricMathAnomalyDetectorSchema,
        Type.Any({
          description: 'The CloudWatch metric math expression for this anomaly detector.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalyDetector',
    description:
      'An anomaly detection model associated with a particular CloudWatch metric, statistic, or metric math expression. You can use the model to display a band of expected, normal values when the metric is graphed.',
  },
)

export type AnomalyDetector = Static<typeof AnomalyDetectorSchema>

export const AnomalyDetectorsSchema = Type.Array(AnomalyDetectorSchema, { ref: 'AnomalyDetectors' })

export type AnomalyDetectors = Static<typeof AnomalyDetectorsSchema>

export const DescribeAnomalyDetectorsOutputSchema = Type.Object(
  {
    AnomalyDetectors: Type.Optional(
      Type.Intersect([
        AnomalyDetectorsSchema,
        Type.Any({
          description: 'The list of anomaly detection models returned by the operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAnomalyDetectorsOutput' },
)

export type DescribeAnomalyDetectorsOutput = Static<typeof DescribeAnomalyDetectorsOutputSchema>

export const AnomalyDetectorTypeSchema = Type.Union(
  [Type.Literal('SINGLE_METRIC'), Type.Literal('METRIC_MATH')],
  { ref: 'AnomalyDetectorType' },
)

export type AnomalyDetectorType = Static<typeof AnomalyDetectorTypeSchema>

export const InsightRuleStateSchema = Type.String({
  ref: 'InsightRuleState',
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 32,
})

export type InsightRuleState = Static<typeof InsightRuleStateSchema>

export const InsightRuleSchemaSchema = Type.String({ ref: 'InsightRuleSchema' })

export type InsightRuleSchema = Static<typeof InsightRuleSchemaSchema>

export const InsightRuleDefinitionSchema = Type.String({
  ref: 'InsightRuleDefinition',
  pattern: '[\\x00-\\x7F]+',
  minLength: 1,
  maxLength: 8192,
})

export type InsightRuleDefinition = Static<typeof InsightRuleDefinitionSchema>

export const InsightRuleIsManagedSchema = Type.Boolean({ ref: 'InsightRuleIsManaged' })

export type InsightRuleIsManaged = Static<typeof InsightRuleIsManagedSchema>

export const InsightRuleSchema = Type.Object(
  {
    Name: Type.Intersect([
      InsightRuleNameSchema,
      Type.Any({ description: 'The name of the rule.' }),
    ]),
    State: Type.Intersect([
      InsightRuleStateSchema,
      Type.Any({ description: 'Indicates whether the rule is enabled or disabled.' }),
    ]),
    Schema: Type.Intersect([
      InsightRuleSchemaSchema,
      Type.Any({
        description:
          'For rules that you create, this is always <code>{"Name": "CloudWatchLogRule", "Version": 1}</code>. For managed rules, this is <code>{"Name": "ServiceLogRule", "Version": 1}</code> ',
      }),
    ]),
    Definition: Type.Intersect([
      InsightRuleDefinitionSchema,
      Type.Any({
        description:
          'The definition of the rule, as a JSON object. The definition contains the keywords used to define contributors, the value to aggregate on if this rule returns a sum instead of a count, and the filters. For details on the valid syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-RuleSyntax.html">Contributor Insights Rule Syntax</a>.',
      }),
    ]),
    ManagedRule: Type.Optional(
      Type.Intersect([
        InsightRuleIsManagedSchema,
        Type.Any({ description: ' An optional built-in rule that Amazon Web Services manages. ' }),
      ]),
    ),
  },
  {
    ref: 'InsightRule',
    description:
      'This structure contains the definition for a Contributor Insights rule. For more information about this rule, see<a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html"> Using Constributor Insights to analyze high-cardinality data</a> in the <i>Amazon CloudWatch User Guide</i>.',
  },
)

export type InsightRule = Static<typeof InsightRuleSchema>

export const InsightRulesSchema = Type.Array(InsightRuleSchema, { ref: 'InsightRules' })

export type InsightRules = Static<typeof InsightRulesSchema>

export const DescribeInsightRulesOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If this parameter is present, it is a token that marks the start of the next batch of returned results. ',
        }),
      ]),
    ),
    InsightRules: Type.Optional(
      Type.Intersect([
        InsightRulesSchema,
        Type.Any({ description: 'The rules returned by the operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeInsightRulesOutput' },
)

export type DescribeInsightRulesOutput = Static<typeof DescribeInsightRulesOutputSchema>

export const DisableInsightRulesOutputSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        BatchFailuresSchema,
        Type.Any({
          description:
            'An array listing the rules that could not be disabled. You cannot disable built-in rules.',
        }),
      ]),
    ),
  },
  { ref: 'DisableInsightRulesOutput' },
)

export type DisableInsightRulesOutput = Static<typeof DisableInsightRulesOutputSchema>

export const EnableInsightRulesOutputSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        BatchFailuresSchema,
        Type.Any({
          description:
            'An array listing the rules that could not be enabled. You cannot disable or enable built-in rules.',
        }),
      ]),
    ),
  },
  { ref: 'EnableInsightRulesOutput' },
)

export type EnableInsightRulesOutput = Static<typeof EnableInsightRulesOutputSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DashboardArnSchema = Type.String({ ref: 'DashboardArn' })

export type DashboardArn = Static<typeof DashboardArnSchema>

export const DashboardBodySchema = Type.String({ ref: 'DashboardBody' })

export type DashboardBody = Static<typeof DashboardBodySchema>

export const GetDashboardOutputSchema = Type.Object(
  {
    DashboardArn: Type.Optional(
      Type.Intersect([
        DashboardArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
      ]),
    ),
    DashboardBody: Type.Optional(
      Type.Intersect([
        DashboardBodySchema,
        Type.Any({
          description:
            'The detailed information about the dashboard, including what widgets are included and their location on the dashboard. For more information about the <code>DashboardBody</code> syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html">Dashboard Body Structure and Syntax</a>. ',
        }),
      ]),
    ),
    DashboardName: Type.Optional(
      Type.Intersect([
        DashboardNameSchema,
        Type.Any({ description: 'The name of the dashboard.' }),
      ]),
    ),
  },
  { ref: 'GetDashboardOutput' },
)

export type GetDashboardOutput = Static<typeof GetDashboardOutputSchema>

export const InsightRuleContributorKeyLabelSchema = Type.String({
  ref: 'InsightRuleContributorKeyLabel',
})

export type InsightRuleContributorKeyLabel = Static<typeof InsightRuleContributorKeyLabelSchema>

export const InsightRuleContributorKeyLabelsSchema = Type.Array(
  InsightRuleContributorKeyLabelSchema,
  { ref: 'InsightRuleContributorKeyLabels' },
)

export type InsightRuleContributorKeyLabels = Static<typeof InsightRuleContributorKeyLabelsSchema>

export const InsightRuleAggregationStatisticSchema = Type.String({
  ref: 'InsightRuleAggregationStatistic',
})

export type InsightRuleAggregationStatistic = Static<typeof InsightRuleAggregationStatisticSchema>

export const InsightRuleUnboundDoubleSchema = Type.Number({ ref: 'InsightRuleUnboundDouble' })

export type InsightRuleUnboundDouble = Static<typeof InsightRuleUnboundDoubleSchema>

export const InsightRuleUnboundLongSchema = Type.Integer({ ref: 'InsightRuleUnboundLong' })

export type InsightRuleUnboundLong = Static<typeof InsightRuleUnboundLongSchema>

export const InsightRuleContributorKeySchema = Type.String({ ref: 'InsightRuleContributorKey' })

export type InsightRuleContributorKey = Static<typeof InsightRuleContributorKeySchema>

export const InsightRuleContributorKeysSchema = Type.Array(InsightRuleContributorKeySchema, {
  ref: 'InsightRuleContributorKeys',
})

export type InsightRuleContributorKeys = Static<typeof InsightRuleContributorKeysSchema>

export const InsightRuleContributorDatapointSchema = Type.Object(
  {
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of the data point.' }),
    ]),
    ApproximateValue: Type.Intersect([
      InsightRuleUnboundDoubleSchema,
      Type.Any({
        description: 'The approximate value that this contributor added during this timestamp.',
      }),
    ]),
  },
  {
    ref: 'InsightRuleContributorDatapoint',
    description:
      '<p>One data point related to one contributor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_InsightRuleContributor.html">InsightRuleContributor</a>.</p>',
  },
)

export type InsightRuleContributorDatapoint = Static<typeof InsightRuleContributorDatapointSchema>

export const InsightRuleContributorDatapointsSchema = Type.Array(
  InsightRuleContributorDatapointSchema,
  { ref: 'InsightRuleContributorDatapoints' },
)

export type InsightRuleContributorDatapoints = Static<typeof InsightRuleContributorDatapointsSchema>

export const InsightRuleContributorSchema = Type.Object(
  {
    Keys: Type.Intersect([
      InsightRuleContributorKeysSchema,
      Type.Any({
        description:
          'One of the log entry field keywords that is used to define contributors for this rule.',
      }),
    ]),
    ApproximateAggregateValue: Type.Intersect([
      InsightRuleUnboundDoubleSchema,
      Type.Any({
        description: 'An approximation of the aggregate value that comes from this contributor.',
      }),
    ]),
    Datapoints: Type.Intersect([
      InsightRuleContributorDatapointsSchema,
      Type.Any({
        description:
          'An array of the data points where this contributor is present. Only the data points when this contributor appeared are included in the array.',
      }),
    ]),
  },
  {
    ref: 'InsightRuleContributor',
    description:
      '<p>One of the unique contributors found by a Contributor Insights rule. If the rule contains multiple keys, then a unique contributor is a unique combination of values from all the keys in the rule.</p> <p>If the rule contains a single key, then each unique contributor is each unique value for this key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  },
)

export type InsightRuleContributor = Static<typeof InsightRuleContributorSchema>

export const InsightRuleContributorsSchema = Type.Array(InsightRuleContributorSchema, {
  ref: 'InsightRuleContributors',
})

export type InsightRuleContributors = Static<typeof InsightRuleContributorsSchema>

export const InsightRuleMetricDatapointSchema = Type.Object(
  {
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of the data point.' }),
    ]),
    UniqueContributors: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            '<p>The number of unique contributors who published data during this timestamp.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
        }),
      ]),
    ),
    MaxContributorValue: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            '<p>The maximum value provided by one contributor during this timestamp. Each timestamp is evaluated separately, so the identity of the max contributor could be different for each timestamp.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
        }),
      ]),
    ),
    SampleCount: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            '<p>The number of occurrences that matched the rule during this data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
        }),
      ]),
    ),
    Average: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            '<p>The average value from all contributors during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
        }),
      ]),
    ),
    Sum: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            '<p>The sum of the values from all contributors during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
        }),
      ]),
    ),
    Minimum: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            '<p>The minimum value from a single contributor during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
        }),
      ]),
    ),
    Maximum: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            '<p>The maximum value from a single occurence from a single contributor during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'InsightRuleMetricDatapoint',
    description:
      '<p>One data point from the metric time series returned in a Contributor Insights rule report.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  },
)

export type InsightRuleMetricDatapoint = Static<typeof InsightRuleMetricDatapointSchema>

export const InsightRuleMetricDatapointsSchema = Type.Array(InsightRuleMetricDatapointSchema, {
  ref: 'InsightRuleMetricDatapoints',
})

export type InsightRuleMetricDatapoints = Static<typeof InsightRuleMetricDatapointsSchema>

export const GetInsightRuleReportOutputSchema = Type.Object(
  {
    KeyLabels: Type.Optional(
      Type.Intersect([
        InsightRuleContributorKeyLabelsSchema,
        Type.Any({
          description:
            'An array of the strings used as the keys for this rule. The keys are the dimensions used to classify contributors. If the rule contains more than one key, then each unique combination of values for the keys is counted as a unique contributor.',
        }),
      ]),
    ),
    AggregationStatistic: Type.Optional(
      Type.Intersect([
        InsightRuleAggregationStatisticSchema,
        Type.Any({
          description: 'Specifies whether this rule aggregates contributor data by COUNT or SUM.',
        }),
      ]),
    ),
    AggregateValue: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundDoubleSchema,
        Type.Any({
          description:
            'The sum of the values from all individual contributors that match the rule.',
        }),
      ]),
    ),
    ApproximateUniqueCount: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundLongSchema,
        Type.Any({
          description:
            'An approximate count of the unique contributors found by this rule in this time period.',
        }),
      ]),
    ),
    Contributors: Type.Optional(
      Type.Intersect([
        InsightRuleContributorsSchema,
        Type.Any({
          description:
            'An array of the unique contributors found by this rule in this time period. If the rule contains multiple keys, each combination of values for the keys counts as a unique contributor.',
        }),
      ]),
    ),
    MetricDatapoints: Type.Optional(
      Type.Intersect([
        InsightRuleMetricDatapointsSchema,
        Type.Any({
          description:
            'A time series of metric data points that matches the time period in the rule request.',
        }),
      ]),
    ),
  },
  { ref: 'GetInsightRuleReportOutput' },
)

export type GetInsightRuleReportOutput = Static<typeof GetInsightRuleReportOutputSchema>

export const InsightRuleMetricNameSchema = Type.String({
  ref: 'InsightRuleMetricName',
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 32,
})

export type InsightRuleMetricName = Static<typeof InsightRuleMetricNameSchema>

export const TimestampsSchema = Type.Array(TimestampSchema, { ref: 'Timestamps' })

export type Timestamps = Static<typeof TimestampsSchema>

export const DatapointValueSchema = Type.Number({ ref: 'DatapointValue' })

export type DatapointValue = Static<typeof DatapointValueSchema>

export const DatapointValuesSchema = Type.Array(DatapointValueSchema, { ref: 'DatapointValues' })

export type DatapointValues = Static<typeof DatapointValuesSchema>

export const StatusCodeSchema = Type.Union(
  [
    Type.Literal('Complete'),
    Type.Literal('InternalError'),
    Type.Literal('PartialData'),
    Type.Literal('Forbidden'),
  ],
  { ref: 'StatusCode' },
)

export type StatusCode = Static<typeof StatusCodeSchema>

export const MessageDataCodeSchema = Type.String({ ref: 'MessageDataCode' })

export type MessageDataCode = Static<typeof MessageDataCodeSchema>

export const MessageDataValueSchema = Type.String({ ref: 'MessageDataValue' })

export type MessageDataValue = Static<typeof MessageDataValueSchema>

export const MessageDataSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        MessageDataCodeSchema,
        Type.Any({ description: 'The error code or status code associated with the message.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([MessageDataValueSchema, Type.Any({ description: 'The message text.' })]),
    ),
  },
  {
    ref: 'MessageData',
    description:
      '<p>A message returned by the <code>GetMetricData</code>API, including a code and a description.</p> <p>If a cross-Region <code>GetMetricData</code> operation fails with a code of <code>Forbidden</code> and a value of <code>Authentication too complex to retrieve cross region data</code>, you can correct the problem by running the <code>GetMetricData</code> operation in the same Region where the metric data is.</p>',
  },
)

export type MessageData = Static<typeof MessageDataSchema>

export const MetricDataResultMessagesSchema = Type.Array(MessageDataSchema, {
  ref: 'MetricDataResultMessages',
})

export type MetricDataResultMessages = Static<typeof MetricDataResultMessagesSchema>

export const MetricDataResultSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        MetricIdSchema,
        Type.Any({ description: 'The short name you specified to represent this metric.' }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        MetricLabelSchema,
        Type.Any({ description: 'The human-readable label associated with the data.' }),
      ]),
    ),
    Timestamps: Type.Optional(
      Type.Intersect([
        TimestampsSchema,
        Type.Any({
          description:
            'The timestamps for the data points, formatted in Unix timestamp format. The number of timestamps always matches the number of values and the value for Timestamps[x] is Values[x].',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        DatapointValuesSchema,
        Type.Any({
          description:
            'The data points for the metric corresponding to <code>Timestamps</code>. The number of values always matches the number of timestamps and the timestamp for Values[x] is Timestamps[x].',
        }),
      ]),
    ),
    StatusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({
          description:
            'The status of the returned data. <code>Complete</code> indicates that all data points in the requested time range were returned. <code>PartialData</code> means that an incomplete set of data points were returned. You can use the <code>NextToken</code> value that was returned and repeat your request to get more data points. <code>NextToken</code> is not returned if you are performing a math expression. <code>InternalError</code> indicates that an error occurred. Retry your request using <code>NextToken</code>, if present.',
        }),
      ]),
    ),
    Messages: Type.Optional(
      Type.Intersect([
        MetricDataResultMessagesSchema,
        Type.Any({
          description: 'A list of messages with additional information about the data returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricDataResult',
    description:
      'A <code>GetMetricData</code> call returns an array of <code>MetricDataResult</code> structures. Each of these structures includes the data points for that metric, along with the timestamps of those data points and other identifying information.',
  },
)

export type MetricDataResult = Static<typeof MetricDataResultSchema>

export const MetricDataResultsSchema = Type.Array(MetricDataResultSchema, {
  ref: 'MetricDataResults',
})

export type MetricDataResults = Static<typeof MetricDataResultsSchema>

export const GetMetricDataOutputSchema = Type.Object(
  {
    MetricDataResults: Type.Optional(
      Type.Intersect([
        MetricDataResultsSchema,
        Type.Any({
          description:
            'The metrics that are returned, including the metric name, namespace, and dimensions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token that marks the next batch of returned results.' }),
      ]),
    ),
    Messages: Type.Optional(
      Type.Intersect([
        MetricDataResultMessagesSchema,
        Type.Any({
          description:
            '<p>Contains a message about this <code>GetMetricData</code> operation, if the operation results in such a message. An example of a message that might be returned is <code>Maximum number of allowed metrics exceeded</code>. If there is a message, as much of the operation as possible is still executed.</p> <p>A message appears here only if it is related to the global <code>GetMetricData</code> operation. Any message about a specific metric returned by the operation appears in the <code>MetricDataResult</code> object returned for that metric.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricDataOutput' },
)

export type GetMetricDataOutput = Static<typeof GetMetricDataOutputSchema>

export const GetMetricDataLabelTimezoneSchema = Type.String({ ref: 'GetMetricDataLabelTimezone' })

export type GetMetricDataLabelTimezone = Static<typeof GetMetricDataLabelTimezoneSchema>

export const DatapointValueMapSchema = Type.Record(Type.String(), DatapointValueSchema, {
  ref: 'DatapointValueMap',
})

export type DatapointValueMap = Static<typeof DatapointValueMapSchema>

export const DatapointSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp used for the data point.' }),
      ]),
    ),
    SampleCount: Type.Optional(
      Type.Intersect([
        DatapointValueSchema,
        Type.Any({
          description:
            'The number of metric values that contributed to the aggregate value of this data point.',
        }),
      ]),
    ),
    Average: Type.Optional(
      Type.Intersect([
        DatapointValueSchema,
        Type.Any({
          description: 'The average of the metric values that correspond to the data point.',
        }),
      ]),
    ),
    Sum: Type.Optional(
      Type.Intersect([
        DatapointValueSchema,
        Type.Any({ description: 'The sum of the metric values for the data point.' }),
      ]),
    ),
    Minimum: Type.Optional(
      Type.Intersect([
        DatapointValueSchema,
        Type.Any({ description: 'The minimum metric value for the data point.' }),
      ]),
    ),
    Maximum: Type.Optional(
      Type.Intersect([
        DatapointValueSchema,
        Type.Any({ description: 'The maximum metric value for the data point.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        StandardUnitSchema,
        Type.Any({ description: 'The standard unit for the data point.' }),
      ]),
    ),
    ExtendedStatistics: Type.Optional(
      Type.Intersect([
        DatapointValueMapSchema,
        Type.Any({ description: 'The percentile statistic for the data point.' }),
      ]),
    ),
  },
  {
    ref: 'Datapoint',
    description: 'Encapsulates the statistical data that CloudWatch computes from metric data.',
  },
)

export type Datapoint = Static<typeof DatapointSchema>

export const DatapointsSchema = Type.Array(DatapointSchema, { ref: 'Datapoints' })

export type Datapoints = Static<typeof DatapointsSchema>

export const GetMetricStatisticsOutputSchema = Type.Object(
  {
    Label: Type.Optional(
      Type.Intersect([
        MetricLabelSchema,
        Type.Any({ description: 'A label for the specified metric.' }),
      ]),
    ),
    Datapoints: Type.Optional(
      Type.Intersect([
        DatapointsSchema,
        Type.Any({ description: 'The data points for the specified metric.' }),
      ]),
    ),
  },
  { ref: 'GetMetricStatisticsOutput' },
)

export type GetMetricStatisticsOutput = Static<typeof GetMetricStatisticsOutputSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1024,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const MetricStreamNameSchema = Type.String({
  ref: 'MetricStreamName',
  minLength: 1,
  maxLength: 255,
})

export type MetricStreamName = Static<typeof MetricStreamNameSchema>

export const MetricStreamFilterMetricNamesSchema = Type.Array(MetricNameSchema, {
  ref: 'MetricStreamFilterMetricNames',
})

export type MetricStreamFilterMetricNames = Static<typeof MetricStreamFilterMetricNamesSchema>

export const MetricStreamFilterSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            '<p>The name of the metric namespace for this filter.</p> <p>The namespace can contain only ASCII printable characters (ASCII range 32 through 126). It must contain at least one non-whitespace character.</p>',
        }),
      ]),
    ),
    MetricNames: Type.Optional(
      Type.Intersect([
        MetricStreamFilterMetricNamesSchema,
        Type.Any({
          description:
            '<p>The names of the metrics to either include or exclude from the metric stream. </p> <p>If you omit this parameter, all metrics in the namespace are included or excluded, depending on whether this filter is specified as an exclude filter or an include filter.</p> <p>Each metric name can contain only ASCII printable characters (ASCII range 32 through 126). Each metric name must contain at least one non-whitespace character.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricStreamFilter',
    description:
      "<p>This structure contains a metric namespace and optionally, a list of metric names, to either include in a metric stream or exclude from a metric stream.</p> <p>A metric stream's filters can include up to 1000 total names. This limit applies to the sum of namespace names and metric names in the filters. For example, this could include 10 metric namespace filters with 99 metrics each, or 20 namespace filters with 49 metrics specified in each filter.</p>",
  },
)

export type MetricStreamFilter = Static<typeof MetricStreamFilterSchema>

export const MetricStreamFiltersSchema = Type.Array(MetricStreamFilterSchema, {
  ref: 'MetricStreamFilters',
})

export type MetricStreamFilters = Static<typeof MetricStreamFiltersSchema>

export const MetricStreamStateSchema = Type.String({ ref: 'MetricStreamState' })

export type MetricStreamState = Static<typeof MetricStreamStateSchema>

export const MetricStreamOutputFormatSchema = Type.Union(
  [Type.Literal('json'), Type.Literal('opentelemetry0.7')],
  { ref: 'MetricStreamOutputFormat' },
)

export type MetricStreamOutputFormat = Static<typeof MetricStreamOutputFormatSchema>

export const MetricStreamStatisticsMetricSchema = Type.Object(
  {
    Namespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({ description: 'The namespace of the metric.' }),
    ]),
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the metric.' }),
    ]),
  },
  {
    ref: 'MetricStreamStatisticsMetric',
    description:
      'This object contains the information for one metric that is to be streamed with additional statistics.',
  },
)

export type MetricStreamStatisticsMetric = Static<typeof MetricStreamStatisticsMetricSchema>

export const MetricStreamStatisticsIncludeMetricsSchema = Type.Array(
  MetricStreamStatisticsMetricSchema,
  { ref: 'MetricStreamStatisticsIncludeMetrics' },
)

export type MetricStreamStatisticsIncludeMetrics = Static<
  typeof MetricStreamStatisticsIncludeMetricsSchema
>

export const MetricStreamStatisticSchema = Type.String({ ref: 'MetricStreamStatistic' })

export type MetricStreamStatistic = Static<typeof MetricStreamStatisticSchema>

export const MetricStreamStatisticsAdditionalStatisticsSchema = Type.Array(
  MetricStreamStatisticSchema,
  { ref: 'MetricStreamStatisticsAdditionalStatistics' },
)

export type MetricStreamStatisticsAdditionalStatistics = Static<
  typeof MetricStreamStatisticsAdditionalStatisticsSchema
>

export const MetricStreamStatisticsConfigurationSchema = Type.Object(
  {
    IncludeMetrics: Type.Intersect([
      MetricStreamStatisticsIncludeMetricsSchema,
      Type.Any({
        description:
          '<p>An array of metric name and namespace pairs that stream the additional statistics listed in the value of the <code>AdditionalStatistics</code> parameter. There can be as many as 100 pairs in the array.</p> <p>All metrics that match the combination of metric name and namespace will be streamed with the additional statistics, no matter their dimensions.</p>',
      }),
    ]),
    AdditionalStatistics: Type.Intersect([
      MetricStreamStatisticsAdditionalStatisticsSchema,
      Type.Any({
        description:
          '<p>The list of additional statistics that are to be streamed for the metrics listed in the <code>IncludeMetrics</code> array in this structure. This list can include as many as 20 statistics.</p> <p>If the <code>OutputFormat</code> for the stream is <code>opentelemetry0.7</code>, the only valid values are <code>p<i>??</i> </code> percentile statistics such as <code>p90</code>, <code>p99</code> and so on.</p> <p>If the <code>OutputFormat</code> for the stream is <code>json</code>, the valid values include the abbreviations for all of the statistics listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. For example, this includes <code>tm98, </code> <code>wm90</code>, <code>PR(:300)</code>, and so on.</p>',
      }),
    ]),
  },
  {
    ref: 'MetricStreamStatisticsConfiguration',
    description:
      'By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. This structure contains information for one metric that includes additional statistics in the stream. For more information about statistics, see CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>.',
  },
)

export type MetricStreamStatisticsConfiguration = Static<
  typeof MetricStreamStatisticsConfigurationSchema
>

export const MetricStreamStatisticsConfigurationsSchema = Type.Array(
  MetricStreamStatisticsConfigurationSchema,
  { ref: 'MetricStreamStatisticsConfigurations' },
)

export type MetricStreamStatisticsConfigurations = Static<
  typeof MetricStreamStatisticsConfigurationsSchema
>

export const IncludeLinkedAccountsMetricsSchema = Type.Boolean({
  ref: 'IncludeLinkedAccountsMetrics',
})

export type IncludeLinkedAccountsMetrics = Static<typeof IncludeLinkedAccountsMetricsSchema>

export const GetMetricStreamOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the metric stream.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MetricStreamNameSchema,
        Type.Any({ description: 'The name of the metric stream.' }),
      ]),
    ),
    IncludeFilters: Type.Optional(
      Type.Intersect([
        MetricStreamFiltersSchema,
        Type.Any({
          description:
            'If this array of metric namespaces is present, then these namespaces are the only metric namespaces that are streamed by this metric stream.',
        }),
      ]),
    ),
    ExcludeFilters: Type.Optional(
      Type.Intersect([
        MetricStreamFiltersSchema,
        Type.Any({
          description:
            'If this array of metric namespaces is present, then these namespaces are the only metric namespaces that are not streamed by this metric stream. In this case, all other metric namespaces in the account are streamed by this metric stream.',
        }),
      ]),
    ),
    FirehoseArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the Amazon Kinesis Data Firehose delivery stream that is used by this metric stream.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the IAM role that is used by this metric stream.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MetricStreamStateSchema,
        Type.Any({
          description:
            'The state of the metric stream. The possible values are <code>running</code> and <code>stopped</code>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the metric stream was created.' }),
      ]),
    ),
    LastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: "The date of the most recent update to the metric stream's configuration.",
        }),
      ]),
    ),
    OutputFormat: Type.Optional(
      Type.Intersect([
        MetricStreamOutputFormatSchema,
        Type.Any({
          description:
            'The output format for the stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>. For more information about metric stream output formats, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams-formats.html">Metric streams output formats</a>.',
        }),
      ]),
    ),
    StatisticsConfigurations: Type.Optional(
      Type.Intersect([
        MetricStreamStatisticsConfigurationsSchema,
        Type.Any({
          description:
            'Each entry in this array displays information about one or more metrics that include additional statistics in the metric stream. For more information about the additional statistics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. ',
        }),
      ]),
    ),
    IncludeLinkedAccountsMetrics: Type.Optional(
      Type.Intersect([
        IncludeLinkedAccountsMetricsSchema,
        Type.Any({
          description:
            'If this is <code>true</code> and this metric stream is in a monitoring account, then the stream includes metrics from source accounts that the monitoring account is linked to.',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricStreamOutput' },
)

export type GetMetricStreamOutput = Static<typeof GetMetricStreamOutputSchema>

export const MetricWidgetImageSchema = Type.String({ ref: 'MetricWidgetImage' })

export type MetricWidgetImage = Static<typeof MetricWidgetImageSchema>

export const GetMetricWidgetImageOutputSchema = Type.Object(
  {
    MetricWidgetImage: Type.Optional(
      Type.Intersect([
        MetricWidgetImageSchema,
        Type.Any({
          description:
            'The image of the graph, in the output format specified. The output is base64-encoded.',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricWidgetImageOutput' },
)

export type GetMetricWidgetImageOutput = Static<typeof GetMetricWidgetImageOutputSchema>

export const LastModifiedSchema = Type.String({ ref: 'LastModified', format: 'date-time' })

export type LastModified = Static<typeof LastModifiedSchema>

export const SizeSchema = Type.Integer({ ref: 'Size' })

export type Size = Static<typeof SizeSchema>

export const DashboardEntrySchema = Type.Object(
  {
    DashboardName: Type.Optional(
      Type.Intersect([
        DashboardNameSchema,
        Type.Any({ description: 'The name of the dashboard.' }),
      ]),
    ),
    DashboardArn: Type.Optional(
      Type.Intersect([
        DashboardArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({
          description:
            'The time stamp of when the dashboard was last modified, either by an API call or through the console. This number is expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        SizeSchema,
        Type.Any({ description: 'The size of the dashboard, in bytes.' }),
      ]),
    ),
  },
  { ref: 'DashboardEntry', description: 'Represents a specific dashboard.' },
)

export type DashboardEntry = Static<typeof DashboardEntrySchema>

export const DashboardEntriesSchema = Type.Array(DashboardEntrySchema, { ref: 'DashboardEntries' })

export type DashboardEntries = Static<typeof DashboardEntriesSchema>

export const ListDashboardsOutputSchema = Type.Object(
  {
    DashboardEntries: Type.Optional(
      Type.Intersect([
        DashboardEntriesSchema,
        Type.Any({ description: 'The list of matching dashboards.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token that marks the start of the next batch of returned results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDashboardsOutput' },
)

export type ListDashboardsOutput = Static<typeof ListDashboardsOutputSchema>

export const TemplateNameSchema = Type.String({
  ref: 'TemplateName',
  pattern: '[0-9A-Za-z][\\-\\.\\_0-9A-Za-z]{0,126}[0-9A-Za-z]',
  minLength: 1,
  maxLength: 128,
})

export type TemplateName = Static<typeof TemplateNameSchema>

export const ManagedRuleStateSchema = Type.Object(
  {
    RuleName: Type.Intersect([
      InsightRuleNameSchema,
      Type.Any({
        description:
          ' The name of the Contributor Insights rule that contains data for the specified Amazon Web Services resource. ',
      }),
    ]),
    State: Type.Intersect([
      InsightRuleStateSchema,
      Type.Any({ description: ' Indicates whether the rule is enabled or disabled. ' }),
    ]),
  },
  { ref: 'ManagedRuleState', description: ' The status of a managed Contributor Insights rule. ' },
)

export type ManagedRuleState = Static<typeof ManagedRuleStateSchema>

export const ManagedRuleDescriptionSchema = Type.Object(
  {
    TemplateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({
          description:
            ' The template name for the managed rule. Used to enable managed rules using <code>PutManagedInsightRules</code>. ',
        }),
      ]),
    ),
    ResourceARN: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            ' If a managed rule is enabled, this is the ARN for the related Amazon Web Services resource. ',
        }),
      ]),
    ),
    RuleState: Type.Optional(
      Type.Intersect([
        ManagedRuleStateSchema,
        Type.Any({
          description:
            ' Describes the state of a managed rule. If present, it contains information about the Contributor Insights rule that contains information about the related Amazon Web Services resource. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRuleDescription',
    description:
      ' Contains information about managed Contributor Insights rules, as returned by <code>ListManagedInsightRules</code>. ',
  },
)

export type ManagedRuleDescription = Static<typeof ManagedRuleDescriptionSchema>

export const ManagedRuleDescriptionsSchema = Type.Array(ManagedRuleDescriptionSchema, {
  ref: 'ManagedRuleDescriptions',
})

export type ManagedRuleDescriptions = Static<typeof ManagedRuleDescriptionsSchema>

export const ListManagedInsightRulesOutputSchema = Type.Object(
  {
    ManagedRules: Type.Optional(
      Type.Intersect([
        ManagedRuleDescriptionsSchema,
        Type.Any({
          description:
            ' The managed rules that are available for the specified Amazon Web Services resource. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' Include this value to get the next set of rules if the value was returned by the previous operation. ',
        }),
      ]),
    ),
  },
  { ref: 'ListManagedInsightRulesOutput' },
)

export type ListManagedInsightRulesOutput = Static<typeof ListManagedInsightRulesOutputSchema>

export const MetricStreamEntrySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the metric stream.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the metric stream was originally created.' }),
      ]),
    ),
    LastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the configuration of this metric stream was most recently updated.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MetricStreamNameSchema,
        Type.Any({ description: 'The name of the metric stream.' }),
      ]),
    ),
    FirehoseArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the Kinesis Firehose devlivery stream that is used for this metric stream.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MetricStreamStateSchema,
        Type.Any({
          description:
            'The current state of this stream. Valid values are <code>running</code> and <code>stopped</code>.',
        }),
      ]),
    ),
    OutputFormat: Type.Optional(
      Type.Intersect([
        MetricStreamOutputFormatSchema,
        Type.Any({
          description:
            'The output format of this metric stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricStreamEntry',
    description: 'This structure contains the configuration information about one metric stream.',
  },
)

export type MetricStreamEntry = Static<typeof MetricStreamEntrySchema>

export const MetricStreamEntriesSchema = Type.Array(MetricStreamEntrySchema, {
  ref: 'MetricStreamEntries',
})

export type MetricStreamEntries = Static<typeof MetricStreamEntriesSchema>

export const ListMetricStreamsOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that marks the start of the next batch of returned results. You can use this token in a subsequent operation to get the next batch of results.',
        }),
      ]),
    ),
    Entries: Type.Optional(
      Type.Intersect([
        MetricStreamEntriesSchema,
        Type.Any({ description: 'The array of metric stream information.' }),
      ]),
    ),
  },
  { ref: 'ListMetricStreamsOutput' },
)

export type ListMetricStreamsOutput = Static<typeof ListMetricStreamsOutputSchema>

export const MetricsSchema = Type.Array(MetricSchema, { ref: 'Metrics' })

export type Metrics = Static<typeof MetricsSchema>

export const OwningAccountsSchema = Type.Array(AccountIdSchema, { ref: 'OwningAccounts' })

export type OwningAccounts = Static<typeof OwningAccountsSchema>

export const ListMetricsOutputSchema = Type.Object(
  {
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({ description: 'The metrics that match your request. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token that marks the start of the next batch of returned results. ',
        }),
      ]),
    ),
    OwningAccounts: Type.Optional(
      Type.Intersect([
        OwningAccountsSchema,
        Type.Any({
          description:
            '<p>If you are using this operation in a monitoring account, this array contains the account IDs of the source accounts where the metrics in the returned data are from.</p> <p>This field is a 1:1 mapping between each metric that is returned and the ID of the owning account.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricsOutput' },
)

export type ListMetricsOutput = Static<typeof ListMetricsOutputSchema>

export const DimensionFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      DimensionNameSchema,
      Type.Any({ description: 'The dimension name to be matched.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        DimensionValueSchema,
        Type.Any({ description: 'The value of the dimension to be matched.' }),
      ]),
    ),
  },
  { ref: 'DimensionFilter', description: 'Represents filters for a dimension.' },
)

export type DimensionFilter = Static<typeof DimensionFilterSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A string that you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The value for the specified tag key.' }),
    ]),
  },
  { ref: 'Tag', description: 'A key-value pair associated with a CloudWatch resource.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The list of tag keys and values associated with the resource you specified.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const PutAnomalyDetectorOutputSchema = Type.Object({}, { ref: 'PutAnomalyDetectorOutput' })

export type PutAnomalyDetectorOutput = Static<typeof PutAnomalyDetectorOutputSchema>

export const LimitExceededFaultSchema = Type.Any({ ref: 'LimitExceededFault' })

export type LimitExceededFault = Static<typeof LimitExceededFaultSchema>

export const DataPathSchema = Type.String({ ref: 'DataPath' })

export type DataPath = Static<typeof DataPathSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const DashboardValidationMessageSchema = Type.Object(
  {
    DataPath: Type.Optional(
      Type.Intersect([
        DataPathSchema,
        Type.Any({ description: 'The data path related to the message.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A message describing the error or warning.' }),
      ]),
    ),
  },
  { ref: 'DashboardValidationMessage', description: 'An error or warning for the operation.' },
)

export type DashboardValidationMessage = Static<typeof DashboardValidationMessageSchema>

export const DashboardValidationMessagesSchema = Type.Array(DashboardValidationMessageSchema, {
  ref: 'DashboardValidationMessages',
})

export type DashboardValidationMessages = Static<typeof DashboardValidationMessagesSchema>

export const PutDashboardOutputSchema = Type.Object(
  {
    DashboardValidationMessages: Type.Optional(
      Type.Intersect([
        DashboardValidationMessagesSchema,
        Type.Any({
          description:
            '<p>If the input for <code>PutDashboard</code> was correct and the dashboard was successfully created or modified, this result is empty.</p> <p>If this result includes only warning messages, then the input was valid enough for the dashboard to be created or modified, but some elements of the dashboard might not render.</p> <p>If this result includes error messages, the input was not valid and the operation failed.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutDashboardOutput' },
)

export type PutDashboardOutput = Static<typeof PutDashboardOutputSchema>

export const DashboardInvalidInputErrorSchema = Type.Any({ ref: 'DashboardInvalidInputError' })

export type DashboardInvalidInputError = Static<typeof DashboardInvalidInputErrorSchema>

export const PutInsightRuleOutputSchema = Type.Object({}, { ref: 'PutInsightRuleOutput' })

export type PutInsightRuleOutput = Static<typeof PutInsightRuleOutputSchema>

export const PutManagedInsightRulesOutputSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        BatchFailuresSchema,
        Type.Any({ description: ' An array that lists the rules that could not be enabled. ' }),
      ]),
    ),
  },
  { ref: 'PutManagedInsightRulesOutput' },
)

export type PutManagedInsightRulesOutput = Static<typeof PutManagedInsightRulesOutputSchema>

export const ManagedRuleSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({
        description:
          ' The template name for the managed Contributor Insights rule, as returned by <code>ListManagedInsightRules</code>. ',
      }),
    ]),
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            ' A list of key-value pairs that you can associate with a managed Contributor Insights rule. You can associate as many as 50 tags with a rule. Tags can help you organize and categorize your resources. You also can use them to scope user permissions by granting a user permission to access or change only the resources that have certain tag values. To associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission. If you are using this operation to update an existing Contributor Insights rule, any tags that you specify in this parameter are ignored. To change the tags of an existing rule, use <code>TagResource</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRule',
    description:
      " Contains the information that's required to enable a managed Contributor Insights rule for an Amazon Web Services resource. ",
  },
)

export type ManagedRule = Static<typeof ManagedRuleSchema>

export const StatisticSetSchema = Type.Object(
  {
    SampleCount: Type.Intersect([
      DatapointValueSchema,
      Type.Any({ description: 'The number of samples used for the statistic set.' }),
    ]),
    Sum: Type.Intersect([
      DatapointValueSchema,
      Type.Any({ description: 'The sum of values for the sample set.' }),
    ]),
    Minimum: Type.Intersect([
      DatapointValueSchema,
      Type.Any({ description: 'The minimum value of the sample set.' }),
    ]),
    Maximum: Type.Intersect([
      DatapointValueSchema,
      Type.Any({ description: 'The maximum value of the sample set.' }),
    ]),
  },
  {
    ref: 'StatisticSet',
    description: 'Represents a set of statistics that describes a specific metric. ',
  },
)

export type StatisticSet = Static<typeof StatisticSetSchema>

export const ValuesSchema = Type.Array(DatapointValueSchema, { ref: 'Values' })

export type Values = Static<typeof ValuesSchema>

export const CountsSchema = Type.Array(DatapointValueSchema, { ref: 'Counts' })

export type Counts = Static<typeof CountsSchema>

export const StorageResolutionSchema = Type.Integer({ ref: 'StorageResolution', minimum: 1 })

export type StorageResolution = Static<typeof StorageResolutionSchema>

export const MetricDatumSchema = Type.Object(
  {
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the metric.' }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({ description: 'The dimensions associated with the metric. ' }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time the metric data was received, expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        DatapointValueSchema,
        Type.Any({
          description:
            '<p>The value for the metric.</p> <p>Although the parameter accepts numbers of type Double, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
        }),
      ]),
    ),
    StatisticValues: Type.Optional(
      Type.Intersect([
        StatisticSetSchema,
        Type.Any({ description: 'The statistical values for the metric.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ValuesSchema,
        Type.Any({
          description:
            '<p>Array of numbers representing the values for the metric during the period. Each unique value is listed just once in this array, and the corresponding number in the <code>Counts</code> array specifies the number of times that value occurred during the period. You can include up to 150 unique values in each <code>PutMetricData</code> action that specifies a <code>Values</code> array.</p> <p>Although the <code>Values</code> array accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
        }),
      ]),
    ),
    Counts: Type.Optional(
      Type.Intersect([
        CountsSchema,
        Type.Any({
          description:
            '<p>Array of numbers that is used along with the <code>Values</code> array. Each number in the <code>Count</code> array is the number of times the corresponding value in the <code>Values</code> array occurred during the period. </p> <p>If you omit the <code>Counts</code> array, the default of 1 is used as the value for each count. If you include a <code>Counts</code> array, it must include the same amount of values as the <code>Values</code> array.</p>',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        StandardUnitSchema,
        Type.Any({
          description:
            '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, this displays the unit that is used for the metric.</p>',
        }),
      ]),
    ),
    StorageResolution: Type.Optional(
      Type.Intersect([
        StorageResolutionSchema,
        Type.Any({
          description:
            '<p>Valid values are 1 and 60. Setting this to 1 specifies this metric as a high-resolution metric, so that CloudWatch stores the metric with sub-minute resolution down to one second. Setting this to 60 specifies this metric as a regular-resolution metric, which CloudWatch stores at 1-minute resolution. Currently, high resolution is available only for custom metrics. For more information about high-resolution metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>This field is optional, if you do not specify it the default of 60 is used.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricDatum',
    description:
      'Encapsulates the information sent to either create a metric or add new values to be aggregated into an existing metric.',
  },
)

export type MetricDatum = Static<typeof MetricDatumSchema>

export const PutMetricStreamOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the metric stream.' }),
      ]),
    ),
  },
  { ref: 'PutMetricStreamOutput' },
)

export type PutMetricStreamOutput = Static<typeof PutMetricStreamOutputSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const InvalidFormatFaultSchema = Type.Any({ ref: 'InvalidFormatFault' })

export type InvalidFormatFault = Static<typeof InvalidFormatFaultSchema>

export const StartMetricStreamsOutputSchema = Type.Object({}, { ref: 'StartMetricStreamsOutput' })

export type StartMetricStreamsOutput = Static<typeof StartMetricStreamsOutputSchema>

export const StopMetricStreamsOutputSchema = Type.Object({}, { ref: 'StopMetricStreamsOutput' })

export type StopMetricStreamsOutput = Static<typeof StopMetricStreamsOutputSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const ActionPrefixSchema = Type.String({
  ref: 'ActionPrefix',
  minLength: 1,
  maxLength: 1024,
})

export type ActionPrefix = Static<typeof ActionPrefixSchema>

export const AlarmNamePrefixSchema = Type.String({
  ref: 'AlarmNamePrefix',
  minLength: 1,
  maxLength: 255,
})

export type AlarmNamePrefix = Static<typeof AlarmNamePrefixSchema>

export const AlarmNamesSchema = Type.Array(AlarmNameSchema, { ref: 'AlarmNames', maxItems: 100 })

export type AlarmNames = Static<typeof AlarmNamesSchema>

export const AlarmTypesSchema = Type.Array(AlarmTypeSchema, { ref: 'AlarmTypes' })

export type AlarmTypes = Static<typeof AlarmTypesSchema>

export const AnomalyDetectorTypesSchema = Type.Array(AnomalyDetectorTypeSchema, {
  ref: 'AnomalyDetectorTypes',
  maxItems: 2,
})

export type AnomalyDetectorTypes = Static<typeof AnomalyDetectorTypesSchema>

export const DashboardNamePrefixSchema = Type.String({ ref: 'DashboardNamePrefix' })

export type DashboardNamePrefix = Static<typeof DashboardNamePrefixSchema>

export const DashboardNamesSchema = Type.Array(DashboardNameSchema, { ref: 'DashboardNames' })

export type DashboardNames = Static<typeof DashboardNamesSchema>

export const DeleteAlarmsInputSchema = Type.Object(
  {
    AlarmNames: Type.Intersect([
      AlarmNamesSchema,
      Type.Any({
        description: 'The alarms to be deleted. Do not enclose the alarm names in quote marks.',
      }),
    ]),
  },
  { ref: 'DeleteAlarmsInput' },
)

export type DeleteAlarmsInput = Static<typeof DeleteAlarmsInputSchema>

export const DeleteAnomalyDetectorInputSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'The namespace associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            'The metric name associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            'The metric dimensions associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    Stat: Type.Optional(
      Type.Intersect([
        AnomalyDetectorMetricStatSchema,
        Type.Any({
          description:
            'The statistic associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    SingleMetricAnomalyDetector: Type.Optional(
      Type.Intersect([
        SingleMetricAnomalyDetectorSchema,
        Type.Any({
          description:
            '<p>A single metric anomaly detector to be deleted.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMathAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the <code>SingleMetricAnomalyDetector</code> property.</p>',
        }),
      ]),
    ),
    MetricMathAnomalyDetector: Type.Optional(
      Type.Intersect([
        MetricMathAnomalyDetectorSchema,
        Type.Any({
          description:
            '<p>The metric math anomaly detector to be deleted.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the <code>MetricMathAnomalyDetector</code> property.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAnomalyDetectorInput' },
)

export type DeleteAnomalyDetectorInput = Static<typeof DeleteAnomalyDetectorInputSchema>

export const DeleteDashboardsInputSchema = Type.Object(
  {
    DashboardNames: Type.Intersect([
      DashboardNamesSchema,
      Type.Any({ description: 'The dashboards to be deleted. This parameter is required.' }),
    ]),
  },
  { ref: 'DeleteDashboardsInput' },
)

export type DeleteDashboardsInput = Static<typeof DeleteDashboardsInputSchema>

export const InsightRuleNamesSchema = Type.Array(InsightRuleNameSchema, { ref: 'InsightRuleNames' })

export type InsightRuleNames = Static<typeof InsightRuleNamesSchema>

export const DeleteInsightRulesInputSchema = Type.Object(
  {
    RuleNames: Type.Intersect([
      InsightRuleNamesSchema,
      Type.Any({
        description:
          'An array of the rule names to delete. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
      }),
    ]),
  },
  { ref: 'DeleteInsightRulesInput' },
)

export type DeleteInsightRulesInput = Static<typeof DeleteInsightRulesInputSchema>

export const DeleteMetricStreamInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MetricStreamNameSchema,
      Type.Any({ description: 'The name of the metric stream to delete.' }),
    ]),
  },
  { ref: 'DeleteMetricStreamInput' },
)

export type DeleteMetricStreamInput = Static<typeof DeleteMetricStreamInputSchema>

export const MaxRecordsSchema = Type.Integer({ ref: 'MaxRecords', minimum: 1, maximum: 100 })

export type MaxRecords = Static<typeof MaxRecordsSchema>

export const ScanBySchema = Type.Union(
  [Type.Literal('TimestampDescending'), Type.Literal('TimestampAscending')],
  { ref: 'ScanBy' },
)

export type ScanBy = Static<typeof ScanBySchema>

export const DescribeAlarmHistoryInputSchema = Type.Object(
  {
    AlarmName: Type.Optional(
      Type.Intersect([AlarmNameSchema, Type.Any({ description: 'The name of the alarm.' })]),
    ),
    AlarmTypes: Type.Optional(
      Type.Intersect([
        AlarmTypesSchema,
        Type.Any({
          description:
            'Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.',
        }),
      ]),
    ),
    HistoryItemType: Type.Optional(
      Type.Intersect([
        HistoryItemTypeSchema,
        Type.Any({ description: 'The type of alarm histories to retrieve.' }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The starting date to retrieve alarm history.' }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The ending date to retrieve alarm history.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({ description: 'The maximum number of alarm history records to retrieve.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned by a previous call to indicate that there is more data available.',
        }),
      ]),
    ),
    ScanBy: Type.Optional(
      Type.Intersect([
        ScanBySchema,
        Type.Any({
          description:
            'Specified whether to return the newest or oldest alarm history first. Specify <code>TimestampDescending</code> to have the newest event history returned first, and specify <code>TimestampAscending</code> to have the oldest history returned first.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAlarmHistoryInput' },
)

export type DescribeAlarmHistoryInput = Static<typeof DescribeAlarmHistoryInputSchema>

export const DescribeAlarmsForMetricInputSchema = Type.Object(
  {
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the metric.' }),
    ]),
    Namespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({ description: 'The namespace of the metric.' }),
    ]),
    Statistic: Type.Optional(
      Type.Intersect([
        StatisticSchema,
        Type.Any({
          description:
            'The statistic for the metric, other than percentiles. For percentile statistics, use <code>ExtendedStatistics</code>.',
        }),
      ]),
    ),
    ExtendedStatistic: Type.Optional(
      Type.Intersect([
        ExtendedStatisticSchema,
        Type.Any({
          description:
            'The percentile statistic for the metric. Specify a value between p0.0 and p100.',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            'The dimensions associated with the metric. If the metric has any associated dimensions, you must specify them in order for the call to succeed.',
        }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([
        PeriodSchema,
        Type.Any({ description: 'The period, in seconds, over which the statistic is applied.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([StandardUnitSchema, Type.Any({ description: 'The unit for the metric.' })]),
    ),
  },
  { ref: 'DescribeAlarmsForMetricInput' },
)

export type DescribeAlarmsForMetricInput = Static<typeof DescribeAlarmsForMetricInputSchema>

export const DescribeAlarmsInputSchema = Type.Object(
  {
    AlarmNames: Type.Optional(
      Type.Intersect([
        AlarmNamesSchema,
        Type.Any({ description: 'The names of the alarms to retrieve information about.' }),
      ]),
    ),
    AlarmNamePrefix: Type.Optional(
      Type.Intersect([
        AlarmNamePrefixSchema,
        Type.Any({
          description:
            '<p>An alarm name prefix. If you specify this parameter, you receive information about all alarms that have names that start with this prefix.</p> <p>If this parameter is specified, you cannot specify <code>AlarmNames</code>.</p>',
        }),
      ]),
    ),
    AlarmTypes: Type.Optional(
      Type.Intersect([
        AlarmTypesSchema,
        Type.Any({
          description:
            'Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.',
        }),
      ]),
    ),
    ChildrenOfAlarmName: Type.Optional(
      Type.Intersect([
        AlarmNameSchema,
        Type.Any({
          description:
            '<p>If you use this parameter and specify the name of a composite alarm, the operation returns information about the "children" alarms of the alarm you specify. These are the metric alarms and composite alarms referenced in the <code>AlarmRule</code> field of the composite alarm that you specify in <code>ChildrenOfAlarmName</code>. Information about the composite alarm that you name in <code>ChildrenOfAlarmName</code> is not returned.</p> <p>If you specify <code>ChildrenOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the <code>Alarm Name</code>, <code>ARN</code>, <code>StateValue</code> (OK/ALARM/INSUFFICIENT_DATA), and <code>StateUpdatedTimestamp</code> information are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>',
        }),
      ]),
    ),
    ParentsOfAlarmName: Type.Optional(
      Type.Intersect([
        AlarmNameSchema,
        Type.Any({
          description:
            '<p>If you use this parameter and specify the name of a metric or composite alarm, the operation returns information about the "parent" alarms of the alarm you specify. These are the composite alarms that have <code>AlarmRule</code> parameters that reference the alarm named in <code>ParentsOfAlarmName</code>. Information about the alarm that you specify in <code>ParentsOfAlarmName</code> is not returned.</p> <p>If you specify <code>ParentsOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the Alarm Name and ARN are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>',
        }),
      ]),
    ),
    StateValue: Type.Optional(
      Type.Intersect([
        StateValueSchema,
        Type.Any({
          description:
            'Specify this parameter to receive information only about alarms that are currently in the state that you specify.',
        }),
      ]),
    ),
    ActionPrefix: Type.Optional(
      Type.Intersect([
        ActionPrefixSchema,
        Type.Any({
          description:
            'Use this parameter to filter the results of the operation to only those alarms that use a certain alarm action. For example, you could specify the ARN of an SNS topic to find all alarms that send notifications to that topic.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({ description: 'The maximum number of alarm descriptions to retrieve.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned by a previous call to indicate that there is more data available.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAlarmsInput' },
)

export type DescribeAlarmsInput = Static<typeof DescribeAlarmsInputSchema>

export const MaxReturnedResultsCountSchema = Type.Integer({
  ref: 'MaxReturnedResultsCount',
  minimum: 1,
})

export type MaxReturnedResultsCount = Static<typeof MaxReturnedResultsCountSchema>

export const DescribeAnomalyDetectorsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Use the token returned by the previous operation to request the next page of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxReturnedResultsCountSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return in one operation. The maximum value that you can specify is 100.</p> <p>To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. </p>',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'Limits the results to only the anomaly detection models that are associated with the specified namespace.',
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            "Limits the results to only the anomaly detection models that are associated with the specified metric name. If there are multiple metrics with this name in different namespaces that have anomaly detection models, they're all returned.",
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            "Limits the results to only the anomaly detection models that are associated with the specified metric dimensions. If there are multiple metrics that have these dimensions and have anomaly detection models associated, they're all returned.",
        }),
      ]),
    ),
    AnomalyDetectorTypes: Type.Optional(
      Type.Intersect([
        AnomalyDetectorTypesSchema,
        Type.Any({
          description:
            'The anomaly detector types to request when using <code>DescribeAnomalyDetectorsInput</code>. If empty, defaults to <code>SINGLE_METRIC</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAnomalyDetectorsInput' },
)

export type DescribeAnomalyDetectorsInput = Static<typeof DescribeAnomalyDetectorsInputSchema>

export const InsightRuleMaxResultsSchema = Type.Integer({
  ref: 'InsightRuleMaxResults',
  minimum: 1,
  maximum: 500,
})

export type InsightRuleMaxResults = Static<typeof InsightRuleMaxResultsSchema>

export const DescribeInsightRulesInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Include this value, if it was returned by the previous operation, to get the next set of rules.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        InsightRuleMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in one operation. If you omit this parameter, the default of 500 is used.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInsightRulesInput' },
)

export type DescribeInsightRulesInput = Static<typeof DescribeInsightRulesInputSchema>

export const DimensionFiltersSchema = Type.Array(DimensionFilterSchema, {
  ref: 'DimensionFilters',
  maxItems: 10,
})

export type DimensionFilters = Static<typeof DimensionFiltersSchema>

export const DisableAlarmActionsInputSchema = Type.Object(
  {
    AlarmNames: Type.Intersect([
      AlarmNamesSchema,
      Type.Any({ description: 'The names of the alarms.' }),
    ]),
  },
  { ref: 'DisableAlarmActionsInput' },
)

export type DisableAlarmActionsInput = Static<typeof DisableAlarmActionsInputSchema>

export const DisableInsightRulesInputSchema = Type.Object(
  {
    RuleNames: Type.Intersect([
      InsightRuleNamesSchema,
      Type.Any({
        description:
          'An array of the rule names to disable. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
      }),
    ]),
  },
  { ref: 'DisableInsightRulesInput' },
)

export type DisableInsightRulesInput = Static<typeof DisableInsightRulesInputSchema>

export const EnableAlarmActionsInputSchema = Type.Object(
  {
    AlarmNames: Type.Intersect([
      AlarmNamesSchema,
      Type.Any({ description: 'The names of the alarms.' }),
    ]),
  },
  { ref: 'EnableAlarmActionsInput' },
)

export type EnableAlarmActionsInput = Static<typeof EnableAlarmActionsInputSchema>

export const EnableInsightRulesInputSchema = Type.Object(
  {
    RuleNames: Type.Intersect([
      InsightRuleNamesSchema,
      Type.Any({
        description:
          'An array of the rule names to enable. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
      }),
    ]),
  },
  { ref: 'EnableInsightRulesInput' },
)

export type EnableInsightRulesInput = Static<typeof EnableInsightRulesInputSchema>

export const ExtendedStatisticsSchema = Type.Array(ExtendedStatisticSchema, {
  ref: 'ExtendedStatistics',
  minItems: 1,
  maxItems: 10,
})

export type ExtendedStatistics = Static<typeof ExtendedStatisticsSchema>

export const GetDashboardInputSchema = Type.Object(
  {
    DashboardName: Type.Intersect([
      DashboardNameSchema,
      Type.Any({ description: 'The name of the dashboard to be described.' }),
    ]),
  },
  { ref: 'GetDashboardInput' },
)

export type GetDashboardInput = Static<typeof GetDashboardInputSchema>

export const InsightRuleUnboundIntegerSchema = Type.Integer({ ref: 'InsightRuleUnboundInteger' })

export type InsightRuleUnboundInteger = Static<typeof InsightRuleUnboundIntegerSchema>

export const InsightRuleMetricListSchema = Type.Array(InsightRuleMetricNameSchema, {
  ref: 'InsightRuleMetricList',
})

export type InsightRuleMetricList = Static<typeof InsightRuleMetricListSchema>

export const InsightRuleOrderBySchema = Type.String({
  ref: 'InsightRuleOrderBy',
  pattern: '[\\x20-\\x7E]+',
  minLength: 1,
  maxLength: 32,
})

export type InsightRuleOrderBy = Static<typeof InsightRuleOrderBySchema>

export const GetInsightRuleReportInputSchema = Type.Object(
  {
    RuleName: Type.Intersect([
      InsightRuleNameSchema,
      Type.Any({ description: 'The name of the rule that you want to see data from.' }),
    ]),
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The start time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The end time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
      }),
    ]),
    Period: Type.Intersect([
      PeriodSchema,
      Type.Any({
        description:
          'The period, in seconds, to use for the statistics in the <code>InsightRuleMetricDatapoint</code> results.',
      }),
    ]),
    MaxContributorCount: Type.Optional(
      Type.Intersect([
        InsightRuleUnboundIntegerSchema,
        Type.Any({
          description:
            'The maximum number of contributors to include in the report. The range is 1 to 100. If you omit this, the default of 10 is used.',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        InsightRuleMetricListSchema,
        Type.Any({
          description:
            "<p>Specifies which metrics to use for aggregation of contributor values for the report. You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>UniqueContributors</code> -- the number of unique contributors for each data point.</p> </li> <li> <p> <code>MaxContributorValue</code> -- the value of the top contributor for each data point. The identity of the contributor might change for each data point in the graph.</p> <p>If this rule aggregates by COUNT, the top contributor for each data point is the contributor with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is the contributor with the highest sum in the log field specified by the rule's <code>Value</code>, during that period.</p> </li> <li> <p> <code>SampleCount</code> -- the number of data points matched by the rule.</p> </li> <li> <p> <code>Sum</code> -- the sum of the values from all contributors during the time period represented by that data point.</p> </li> <li> <p> <code>Minimum</code> -- the minimum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Maximum</code> -- the maximum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Average</code> -- the average value from all contributors during the time period represented by that data point.</p> </li> </ul>",
        }),
      ]),
    ),
    OrderBy: Type.Optional(
      Type.Intersect([
        InsightRuleOrderBySchema,
        Type.Any({
          description:
            'Determines what statistic to use to rank the contributors. Valid values are SUM and MAXIMUM.',
        }),
      ]),
    ),
  },
  { ref: 'GetInsightRuleReportInput' },
)

export type GetInsightRuleReportInput = Static<typeof GetInsightRuleReportInputSchema>

export const GetMetricDataMaxDatapointsSchema = Type.Integer({ ref: 'GetMetricDataMaxDatapoints' })

export type GetMetricDataMaxDatapoints = Static<typeof GetMetricDataMaxDatapointsSchema>

export const LabelOptionsSchema = Type.Object(
  {
    Timezone: Type.Optional(
      Type.Intersect([
        GetMetricDataLabelTimezoneSchema,
        Type.Any({
          description:
            'The time zone to use for metric data return in this operation. The format is <code>+</code> or <code>-</code> followed by four digits. The first two digits indicate the number of hours ahead or behind of UTC, and the final two digits are the number of minutes. For example, +0130 indicates a time zone that is 1 hour and 30 minutes ahead of UTC. The default is +0000. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LabelOptions',
    description:
      '<p>This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels that are associated with returned metrics display the correct time for your time zone. </p> <p>The <code>Timezone</code> value affects a label only if you have a time-based dynamic expression in the label. For more information about dynamic expressions in labels, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
  },
)

export type LabelOptions = Static<typeof LabelOptionsSchema>

export const GetMetricDataInputSchema = Type.Object(
  {
    MetricDataQueries: Type.Intersect([
      MetricDataQueriesSchema,
      Type.Any({
        description:
          'The metric queries to be returned. A single <code>GetMetricData</code> call can include as many as 500 <code>MetricDataQuery</code> structures. Each of these structures can specify either a metric to retrieve, a Metrics Insights query, or a math expression to perform on retrieved data. ',
      }),
    ]),
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "<p>The time stamp indicating the earliest data to be returned.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. </p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>StartTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>StartTime</code>.</p>",
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "<p>The time stamp indicating the latest data to be returned.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp.</p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>EndTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>EndTime</code>.</p>",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Include this value, if it was returned by the previous <code>GetMetricData</code> operation, to get the next set of data points.',
        }),
      ]),
    ),
    ScanBy: Type.Optional(
      Type.Intersect([
        ScanBySchema,
        Type.Any({
          description:
            'The order in which data points should be returned. <code>TimestampDescending</code> returns the newest data first and paginates when the <code>MaxDatapoints</code> limit is reached. <code>TimestampAscending</code> returns the oldest data first and paginates when the <code>MaxDatapoints</code> limit is reached.',
        }),
      ]),
    ),
    MaxDatapoints: Type.Optional(
      Type.Intersect([
        GetMetricDataMaxDatapointsSchema,
        Type.Any({
          description:
            'The maximum number of data points the request should return before paginating. If you omit this, the default of 100,800 is used.',
        }),
      ]),
    ),
    LabelOptions: Type.Optional(
      Type.Intersect([
        LabelOptionsSchema,
        Type.Any({
          description:
            'This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels of returned data display the correct time for your time zone. ',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricDataInput' },
)

export type GetMetricDataInput = Static<typeof GetMetricDataInputSchema>

export const StatisticsSchema = Type.Array(StatisticSchema, {
  ref: 'Statistics',
  minItems: 1,
  maxItems: 5,
})

export type Statistics = Static<typeof StatisticsSchema>

export const GetMetricStatisticsInputSchema = Type.Object(
  {
    Namespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({ description: 'The namespace of the metric, with or without spaces.' }),
    ]),
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the metric, with or without spaces.' }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            'The dimensions. If the metric contains multiple dimensions, you must include a value for each dimension. CloudWatch treats each unique combination of dimensions as a separate metric. If a specific combination of dimensions was not published, you can\'t retrieve statistics for it. You must specify the same dimensions that were used when the metrics were created. For an example, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#dimension-combinations">Dimension Combinations</a> in the <i>Amazon CloudWatch User Guide</i>. For more information about specifying dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.',
        }),
      ]),
    ),
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The time stamp that determines the first data point to return. Start times are evaluated relative to the time that CloudWatch receives the request.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-03T23:00:00Z).</p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p>',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The time stamp that determines the last data point to return.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-10T23:00:00Z).</p>',
      }),
    ]),
    Period: Type.Intersect([
      PeriodSchema,
      Type.Any({
        description:
          '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
      }),
    ]),
    Statistics: Type.Optional(
      Type.Intersect([
        StatisticsSchema,
        Type.Any({
          description:
            'The metric statistics, other than percentile. For percentile statistics, use <code>ExtendedStatistics</code>. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both.',
        }),
      ]),
    ),
    ExtendedStatistics: Type.Optional(
      Type.Intersect([
        ExtendedStatisticsSchema,
        Type.Any({
          description:
            'The percentile statistics. Specify values between p0.0 and p100. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both. Percentile statistics are not available for metrics when any of the metric values are negative numbers.',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        StandardUnitSchema,
        Type.Any({
          description:
            'The unit for a given metric. If you omit <code>Unit</code>, all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricStatisticsInput' },
)

export type GetMetricStatisticsInput = Static<typeof GetMetricStatisticsInputSchema>

export const GetMetricStreamInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MetricStreamNameSchema,
      Type.Any({ description: 'The name of the metric stream to retrieve information about.' }),
    ]),
  },
  { ref: 'GetMetricStreamInput' },
)

export type GetMetricStreamInput = Static<typeof GetMetricStreamInputSchema>

export const MetricWidgetSchema = Type.String({ ref: 'MetricWidget' })

export type MetricWidget = Static<typeof MetricWidgetSchema>

export const OutputFormatSchema = Type.String({ ref: 'OutputFormat' })

export type OutputFormat = Static<typeof OutputFormatSchema>

export const GetMetricWidgetImageInputSchema = Type.Object(
  {
    MetricWidget: Type.Intersect([
      MetricWidgetSchema,
      Type.Any({
        description:
          '<p>A JSON string that defines the bitmap graph to be retrieved. The string includes the metrics to include in the graph, statistics, annotations, title, axis limits, and so on. You can include only one <code>MetricWidget</code> parameter in each <code>GetMetricWidgetImage</code> call.</p> <p>For more information about the syntax of <code>MetricWidget</code> see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Metric-Widget-Structure.html">GetMetricWidgetImage: Metric Widget Structure and Syntax</a>.</p> <p>If any metric on the graph could not load all the requested data points, an orange triangle with an exclamation point appears next to the graph legend.</p>',
      }),
    ]),
    OutputFormat: Type.Optional(
      Type.Intersect([
        OutputFormatSchema,
        Type.Any({
          description:
            '<p>The format of the resulting image. Only PNG images are supported.</p> <p>The default is <code>png</code>. If you specify <code>png</code>, the API returns an HTTP response with the content-type set to <code>text/xml</code>. The image data is in a <code>MetricWidgetImage</code> field. For example:</p> <p> <code> &lt;GetMetricWidgetImageResponse xmlns=&lt;URLstring&gt;&gt;</code> </p> <p> <code> &lt;GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;MetricWidgetImage&gt;</code> </p> <p> <code> iVBORw0KGgoAAAANSUhEUgAAAlgAAAGQEAYAAAAip...</code> </p> <p> <code> &lt;/MetricWidgetImage&gt;</code> </p> <p> <code> &lt;/GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;ResponseMetadata&gt;</code> </p> <p> <code> &lt;RequestId&gt;6f0d4192-4d42-11e8-82c1-f539a07e0e3b&lt;/RequestId&gt;</code> </p> <p> <code> &lt;/ResponseMetadata&gt;</code> </p> <p> <code>&lt;/GetMetricWidgetImageResponse&gt;</code> </p> <p>The <code>image/png</code> setting is intended only for custom HTTP requests. For most use cases, and all actions using an Amazon Web Services SDK, you should use <code>png</code>. If you specify <code>image/png</code>, the HTTP response has a content-type set to <code>image/png</code>, and the body of the response is a PNG image. </p>',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricWidgetImageInput' },
)

export type GetMetricWidgetImageInput = Static<typeof GetMetricWidgetImageInputSchema>

export const IncludeLinkedAccountsSchema = Type.Boolean({ ref: 'IncludeLinkedAccounts' })

export type IncludeLinkedAccounts = Static<typeof IncludeLinkedAccountsSchema>

export const ListDashboardsInputSchema = Type.Object(
  {
    DashboardNamePrefix: Type.Optional(
      Type.Intersect([
        DashboardNamePrefixSchema,
        Type.Any({
          description:
            'If you specify this parameter, only the dashboards with names starting with the specified string are listed. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, ".", "-", and "_". ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned by a previous call to indicate that there is more data available.',
        }),
      ]),
    ),
  },
  { ref: 'ListDashboardsInput' },
)

export type ListDashboardsInput = Static<typeof ListDashboardsInputSchema>

export const ListManagedInsightRulesInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' Include this value to get the next set of rules if the value was returned by the previous operation. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        InsightRuleMaxResultsSchema,
        Type.Any({
          description:
            ' The maximum number of results to return in one operation. If you omit this parameter, the default number is used. The default number is <code>100</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ListManagedInsightRulesInput' },
)

export type ListManagedInsightRulesInput = Static<typeof ListManagedInsightRulesInputSchema>

export const ListMetricStreamsMaxResultsSchema = Type.Integer({
  ref: 'ListMetricStreamsMaxResults',
  minimum: 1,
  maximum: 500,
})

export type ListMetricStreamsMaxResults = Static<typeof ListMetricStreamsMaxResultsSchema>

export const ListMetricStreamsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Include this value, if it was returned by the previous call, to get the next set of metric streams.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListMetricStreamsMaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in one operation.' }),
      ]),
    ),
  },
  { ref: 'ListMetricStreamsInput' },
)

export type ListMetricStreamsInput = Static<typeof ListMetricStreamsInputSchema>

export const RecentlyActiveSchema = Type.Literal('PT3H', { ref: 'RecentlyActive' })

export type RecentlyActive = Static<typeof RecentlyActiveSchema>

export const ListMetricsInputSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'The metric namespace to filter against. Only the namespace that matches exactly will be returned.',
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            'The name of the metric to filter against. Only the metrics with names that match exactly will be returned.',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionFiltersSchema,
        Type.Any({
          description:
            'The dimensions to filter against. Only the dimensions that match exactly will be returned.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned by a previous call to indicate that there is more data available.',
        }),
      ]),
    ),
    RecentlyActive: Type.Optional(
      Type.Intersect([
        RecentlyActiveSchema,
        Type.Any({
          description:
            '<p>To filter the results to show only metrics that have had data points published in the past three hours, specify this parameter with a value of <code>PT3H</code>. This is the only valid value for this parameter.</p> <p>The results that are returned are an approximation of the value you specify. There is a low probability that the returned results include metrics with last published data as much as 40 minutes more than the specified time interval.</p>',
        }),
      ]),
    ),
    IncludeLinkedAccounts: Type.Optional(
      Type.Intersect([
        IncludeLinkedAccountsSchema,
        Type.Any({
          description:
            '<p>If you are using this operation in a monitoring account, specify <code>true</code> to include metrics from source accounts in the returned data.</p> <p>The default is <code>false</code>.</p>',
        }),
      ]),
    ),
    OwningAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'When you use this operation in a monitoring account, use this field to return metrics only from one source account. To do so, specify that source account ID in this field, and also specify <code>true</code> for <code>IncludeLinkedAccounts</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricsInput' },
)

export type ListMetricsInput = Static<typeof ListMetricsInputSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          '<p>The ARN of the CloudWatch resource that you want to view tags for.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ManagedRulesSchema = Type.Array(ManagedRuleSchema, { ref: 'ManagedRules' })

export type ManagedRules = Static<typeof ManagedRulesSchema>

export const MetricDataSchema = Type.Array(MetricDatumSchema, { ref: 'MetricData' })

export type MetricData = Static<typeof MetricDataSchema>

export const MetricStreamNamesSchema = Type.Array(MetricStreamNameSchema, {
  ref: 'MetricStreamNames',
})

export type MetricStreamNames = Static<typeof MetricStreamNamesSchema>

export const PutAnomalyDetectorInputSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'The namespace of the metric to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            'The name of the metric to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            'The metric dimensions to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    Stat: Type.Optional(
      Type.Intersect([
        AnomalyDetectorMetricStatSchema,
        Type.Any({
          description:
            'The statistic to use for the metric and the anomaly detection model.Use SingleMetricAnomalyDetector.',
          deprecated: true,
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        AnomalyDetectorConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude when training and updating the model. You can specify as many as 10 time ranges.</p> <p>The configuration can also include the time zone to use for the metric.</p>',
        }),
      ]),
    ),
    SingleMetricAnomalyDetector: Type.Optional(
      Type.Intersect([
        SingleMetricAnomalyDetectorSchema,
        Type.Any({
          description:
            '<p>A single metric anomaly detector to be created.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMatchAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the property <code>SingleMetricAnomalyDetector</code>.</p>',
        }),
      ]),
    ),
    MetricMathAnomalyDetector: Type.Optional(
      Type.Intersect([
        MetricMathAnomalyDetectorSchema,
        Type.Any({
          description:
            '<p>The metric math anomaly detector to be created.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the property <code>MetricMathAnomalyDetector</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutAnomalyDetectorInput' },
)

export type PutAnomalyDetectorInput = Static<typeof PutAnomalyDetectorInputSchema>

export const PutCompositeAlarmInputSchema = Type.Object(
  {
    ActionsEnabled: Type.Optional(
      Type.Intersect([
        ActionsEnabledSchema,
        Type.Any({
          description:
            'Indicates whether actions should be executed during any changes to the alarm state of the composite alarm. The default is <code>TRUE</code>.',
        }),
      ]),
    ),
    AlarmActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            '<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> | <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i> </code> </p>',
        }),
      ]),
    ),
    AlarmDescription: Type.Optional(
      Type.Intersect([
        AlarmDescriptionSchema,
        Type.Any({ description: 'The description for the composite alarm.' }),
      ]),
    ),
    AlarmName: Type.Intersect([
      AlarmNameSchema,
      Type.Any({
        description:
          'The name for the composite alarm. This name must be unique within the Region.',
      }),
    ]),
    AlarmRule: Type.Intersect([
      AlarmRuleSchema,
      Type.Any({
        description:
          '<p>An expression that specifies which other alarms are to be evaluated to determine this composite alarm\'s state. For each alarm that you reference, you designate a function that specifies whether that alarm needs to be in ALARM state, OK state, or INSUFFICIENT_DATA state. You can use operators (AND, OR and NOT) to combine multiple functions in a single expression. You can use parenthesis to logically group the functions in your expression.</p> <p>You can use either alarm names or ARNs to reference the other alarms that are to be evaluated.</p> <p>Functions can include the following:</p> <ul> <li> <p> <code>ALARM("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in ALARM state.</p> </li> <li> <p> <code>OK("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in OK state.</p> </li> <li> <p> <code>INSUFFICIENT_DATA("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in INSUFFICIENT_DATA state.</p> </li> <li> <p> <code>TRUE</code> always evaluates to TRUE.</p> </li> <li> <p> <code>FALSE</code> always evaluates to FALSE.</p> </li> </ul> <p>TRUE and FALSE are useful for testing a complex <code>AlarmRule</code> structure, and for testing your alarm actions.</p> <p>Alarm names specified in <code>AlarmRule</code> can be surrounded with double-quotes ("), but do not have to be.</p> <p>The following are some examples of <code>AlarmRule</code>:</p> <ul> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND ALARM(DiskReadOpsTooHigh)</code> specifies that the composite alarm goes into ALARM state only if both CPUUtilizationTooHigh and DiskReadOpsTooHigh alarms are in ALARM state.</p> </li> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND NOT ALARM(DeploymentInProgress)</code> specifies that the alarm goes to ALARM state if CPUUtilizationTooHigh is in ALARM state and DeploymentInProgress is not in ALARM state. This example reduces alarm noise during a known deployment window.</p> </li> <li> <p> <code>(ALARM(CPUUtilizationTooHigh) OR ALARM(DiskReadOpsTooHigh)) AND OK(NetworkOutTooHigh)</code> goes into ALARM state if CPUUtilizationTooHigh OR DiskReadOpsTooHigh is in ALARM state, and if NetworkOutTooHigh is in OK state. This provides another example of using a composite alarm to prevent noise. This rule ensures that you are not notified with an alarm action on high CPU or disk usage if a known network problem is also occurring.</p> </li> </ul> <p>The <code>AlarmRule</code> can specify as many as 100 "children" alarms. The <code>AlarmRule</code> expression can have as many as 500 elements. Elements are child alarms, TRUE or FALSE statements, and parentheses.</p>',
      }),
    ]),
    InsufficientDataActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            '<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>',
        }),
      ]),
    ),
    OKActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            '<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs to associate with the composite alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.</p>',
        }),
      ]),
    ),
    ActionsSuppressor: Type.Optional(
      Type.Intersect([
        AlarmArnSchema,
        Type.Any({
          description:
            ' Actions will be suppressed if the suppressor alarm is in the <code>ALARM</code> state. <code>ActionsSuppressor</code> can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ',
        }),
      ]),
    ),
    ActionsSuppressorWaitPeriod: Type.Optional(
      Type.Intersect([
        SuppressorPeriodSchema,
        Type.Any({
          description:
            '<p> The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>WaitPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
        }),
      ]),
    ),
    ActionsSuppressorExtensionPeriod: Type.Optional(
      Type.Intersect([
        SuppressorPeriodSchema,
        Type.Any({
          description:
            '<p> The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>ExtensionPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'PutCompositeAlarmInput' },
)

export type PutCompositeAlarmInput = Static<typeof PutCompositeAlarmInputSchema>

export const PutDashboardInputSchema = Type.Object(
  {
    DashboardName: Type.Intersect([
      DashboardNameSchema,
      Type.Any({
        description:
          'The name of the dashboard. If a dashboard with this name already exists, this call modifies that dashboard, replacing its current contents. Otherwise, a new dashboard is created. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, "-", and "_". This parameter is required.',
      }),
    ]),
    DashboardBody: Type.Intersect([
      DashboardBodySchema,
      Type.Any({
        description:
          '<p>The detailed information about the dashboard in JSON format, including the widgets to include and their location on the dashboard. This parameter is required.</p> <p>For more information about the syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html">Dashboard Body Structure and Syntax</a>.</p>',
      }),
    ]),
  },
  { ref: 'PutDashboardInput' },
)

export type PutDashboardInput = Static<typeof PutDashboardInputSchema>

export const PutInsightRuleInputSchema = Type.Object(
  {
    RuleName: Type.Intersect([
      InsightRuleNameSchema,
      Type.Any({ description: 'A unique name for the rule.' }),
    ]),
    RuleState: Type.Optional(
      Type.Intersect([
        InsightRuleStateSchema,
        Type.Any({ description: 'The state of the rule. Valid values are ENABLED and DISABLED.' }),
      ]),
    ),
    RuleDefinition: Type.Intersect([
      InsightRuleDefinitionSchema,
      Type.Any({
        description:
          'The definition of the rule, as a JSON object. For details on the valid syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-RuleSyntax.html">Contributor Insights Rule Syntax</a>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs to associate with the Contributor Insights rule. You can associate as many as 50 tags with a rule.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p> <p>To be able to associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission.</p> <p>If you are using this operation to update an existing Contributor Insights rule, any tags you specify in this parameter are ignored. To change the tags of an existing rule, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutInsightRuleInput' },
)

export type PutInsightRuleInput = Static<typeof PutInsightRuleInputSchema>

export const PutManagedInsightRulesInputSchema = Type.Object(
  {
    ManagedRules: Type.Intersect([
      ManagedRulesSchema,
      Type.Any({ description: ' A list of <code>ManagedRules</code> to enable. ' }),
    ]),
  },
  { ref: 'PutManagedInsightRulesInput' },
)

export type PutManagedInsightRulesInput = Static<typeof PutManagedInsightRulesInputSchema>

export const PutMetricAlarmInputSchema = Type.Object(
  {
    AlarmName: Type.Intersect([
      AlarmNameSchema,
      Type.Any({
        description:
          "<p>The name for the alarm. This name must be unique within the Region.</p> <p>The name must contain only UTF-8 characters, and can't contain ASCII control characters</p>",
      }),
    ]),
    AlarmDescription: Type.Optional(
      Type.Intersect([
        AlarmDescriptionSchema,
        Type.Any({ description: 'The description for the alarm.' }),
      ]),
    ),
    ActionsEnabled: Type.Optional(
      Type.Intersect([
        ActionsEnabledSchema,
        Type.Any({
          description:
            'Indicates whether actions should be executed during any changes to the alarm state. The default is <code>TRUE</code>.',
        }),
      ]),
    ),
    OKActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            '<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
        }),
      ]),
    ),
    AlarmActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            '<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
        }),
      ]),
    ),
    InsufficientDataActions: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            '<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            '<p>The name for the metric associated with the alarm. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>If you are creating an alarm based on a math expression, you cannot specify this parameter, or any of the <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters. Instead, you specify all this information in the <code>Metrics</code> array.</p>',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            'The namespace for the metric associated specified in <code>MetricName</code>.',
        }),
      ]),
    ),
    Statistic: Type.Optional(
      Type.Intersect([
        StatisticSchema,
        Type.Any({
          description:
            'The statistic for the metric specified in <code>MetricName</code>, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.',
        }),
      ]),
    ),
    ExtendedStatistic: Type.Optional(
      Type.Intersect([
        ExtendedStatisticSchema,
        Type.Any({
          description:
            'The percentile statistic for the metric specified in <code>MetricName</code>. Specify a value between p0.0 and p100. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description: 'The dimensions for the metric specified in <code>MetricName</code>.',
        }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([
        PeriodSchema,
        Type.Any({
          description:
            '<p>The length, in seconds, used each time the metric specified in <code>MetricName</code> is evaluated. Valid values are 10, 30, and any multiple of 60.</p> <p> <code>Period</code> is required for alarms based on static thresholds. If you are creating an alarm based on a metric math expression, you specify the period for each metric within the objects in the <code>Metrics</code> array.</p> <p>Be sure to specify 10 or 30 only for metrics that are stored by a <code>PutMetricData</code> call with a <code>StorageResolution</code> of 1. If you specify a period of 10 or 30 for a metric that does not have sub-minute resolution, the alarm still attempts to gather data at the period rate that you specify. In this case, it does not receive data for the attempts that do not correspond to a one-minute data resolution, and the alarm might often lapse into INSUFFICENT_DATA status. Specifying 10 or 30 also sets this alarm as a high-resolution alarm, which has a higher charge than other alarms. For more information about pricing, see <a href="https://aws.amazon.com/cloudwatch/pricing/">Amazon CloudWatch Pricing</a>.</p> <p>An alarm\'s total current evaluation period can be no longer than one day, so <code>Period</code> multiplied by <code>EvaluationPeriods</code> cannot be more than 86,400 seconds.</p>',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        StandardUnitSchema,
        Type.Any({
          description:
            "<p>The unit of measure for the statistic. For example, the units for the Amazon EC2 NetworkIn metric are Bytes because NetworkIn tracks the number of bytes that an instance receives on all network interfaces. You can also specify a unit when you create a custom metric. Units help provide conceptual meaning to your data. Metric data points that specify a unit of measure, such as Percent, are aggregated separately.</p> <p>If you don't specify <code>Unit</code>, CloudWatch retrieves all unit types that have been published for the metric and attempts to evaluate the alarm. Usually, metrics are published with only one unit, so the alarm works as intended.</p> <p>However, if the metric is published with multiple types of units and you don't specify a unit, the alarm's behavior is not defined and it behaves unpredictably.</p> <p>We recommend omitting <code>Unit</code> so that you don't inadvertently specify an incorrect unit that is not published for this metric. Doing so causes the alarm to be stuck in the <code>INSUFFICIENT DATA</code> state.</p>",
        }),
      ]),
    ),
    EvaluationPeriods: Type.Intersect([
      EvaluationPeriodsSchema,
      Type.Any({
        description:
          '<p>The number of periods over which data is compared to the specified threshold. If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies that number. If you are setting an "M out of N" alarm, this value is the N.</p> <p>An alarm\'s total current evaluation period can be no longer than one day, so this number multiplied by <code>Period</code> cannot be more than 86,400 seconds.</p>',
      }),
    ]),
    DatapointsToAlarm: Type.Optional(
      Type.Intersect([
        DatapointsToAlarmSchema,
        Type.Any({
          description:
            'The number of data points that must be breaching to trigger the alarm. This is used only if you are setting an "M out of N" alarm. In that case, this value is the M. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation">Evaluating an Alarm</a> in the <i>Amazon CloudWatch User Guide</i>.',
        }),
      ]),
    ),
    Threshold: Type.Optional(
      Type.Intersect([
        ThresholdSchema,
        Type.Any({
          description:
            '<p>The value against which the specified statistic is compared.</p> <p>This parameter is required for alarms based on static thresholds, but should not be used for alarms based on anomaly detection models.</p>',
        }),
      ]),
    ),
    ComparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({
        description:
          '<p> The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.</p> <p>The values <code>LessThanLowerOrGreaterThanUpperThreshold</code>, <code>LessThanLowerThreshold</code>, and <code>GreaterThanUpperThreshold</code> are used only for alarms based on anomaly detection models.</p>',
      }),
    ]),
    TreatMissingData: Type.Optional(
      Type.Intersect([
        TreatMissingDataSchema,
        Type.Any({
          description:
            '<p> Sets how this alarm is to handle missing data points. If <code>TreatMissingData</code> is omitted, the default behavior of <code>missing</code> is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data">Configuring How CloudWatch Alarms Treats Missing Data</a>.</p> <p>Valid Values: <code>breaching | notBreaching | ignore | missing</code> </p> <note> <p>Alarms that evaluate metrics in the <code>AWS/DynamoDB</code> namespace always <code>ignore</code> missing data even if you choose a different option for <code>TreatMissingData</code>. When an <code>AWS/DynamoDB</code> metric has missing data, alarms that evaluate that metric remain in their current state.</p> </note>',
        }),
      ]),
    ),
    EvaluateLowSampleCountPercentile: Type.Optional(
      Type.Intersect([
        EvaluateLowSampleCountPercentileSchema,
        Type.Any({
          description:
            '<p> Used only for alarms based on percentiles. If you specify <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If you specify <code>evaluate</code> or omit this parameter, the alarm is always evaluated and possibly changes state no matter how many data points are available. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#percentiles-with-low-samples">Percentile-Based CloudWatch Alarms and Low Data Samples</a>.</p> <p>Valid Values: <code>evaluate | ignore</code> </p>',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricDataQueriesSchema,
        Type.Any({
          description:
            '<p>An array of <code>MetricDataQuery</code> structures that enable you to create an alarm based on the result of a metric math expression. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>Each item in the <code>Metrics</code> array either retrieves a metric or performs a math expression.</p> <p>One item in the <code>Metrics</code> array is the expression that the alarm watches. You designate this expression by setting <code>ReturnData</code> to true for this object in the array. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDataQuery.html">MetricDataQuery</a>.</p> <p>If you use the <code>Metrics</code> parameter, you cannot include the <code>MetricName</code>, <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters of <code>PutMetricAlarm</code> in the same operation. Instead, you retrieve the metrics you are using in your math expression as part of the <code>Metrics</code> array.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>If you are using this operation to update an existing alarm, any tags you specify in this parameter are ignored. To change the tags of an existing alarm, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
        }),
      ]),
    ),
    ThresholdMetricId: Type.Optional(
      Type.Intersect([
        MetricIdSchema,
        Type.Any({
          description:
            '<p>If this is an alarm based on an anomaly detection model, make this value match the ID of the <code>ANOMALY_DETECTION_BAND</code> function.</p> <p>For an example of how to use this parameter, see the <b>Anomaly Detection Model Alarm</b> example on this page.</p> <p>If your alarm uses this parameter, it cannot have Auto Scaling actions.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutMetricAlarmInput' },
)

export type PutMetricAlarmInput = Static<typeof PutMetricAlarmInputSchema>

export const PutMetricDataInputSchema = Type.Object(
  {
    Namespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({
        description:
          '<p>The namespace for the metric data. You can use ASCII characters for the namespace, except for control characters which are not supported.</p> <p>To avoid conflicts with Amazon Web Services service namespaces, you should not specify a namespace that begins with <code>AWS/</code> </p>',
      }),
    ]),
    MetricData: Type.Intersect([
      MetricDataSchema,
      Type.Any({
        description:
          'The data for the metric. The array can include no more than 1000 metrics per call.',
      }),
    ]),
  },
  { ref: 'PutMetricDataInput' },
)

export type PutMetricDataInput = Static<typeof PutMetricDataInputSchema>

export const PutMetricStreamInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MetricStreamNameSchema,
      Type.Any({
        description:
          '<p>If you are creating a new metric stream, this is the name for the new stream. The name must be different than the names of other metric streams in this account and Region.</p> <p>If you are updating a metric stream, specify the name of that stream here.</p> <p>Valid characters are A-Z, a-z, 0-9, "-" and "_".</p>',
      }),
    ]),
    IncludeFilters: Type.Optional(
      Type.Intersect([
        MetricStreamFiltersSchema,
        Type.Any({
          description:
            '<p>If you specify this parameter, the stream sends only the metrics from the metric namespaces that you specify here.</p> <p>You cannot include <code>IncludeFilters</code> and <code>ExcludeFilters</code> in the same operation.</p>',
        }),
      ]),
    ),
    ExcludeFilters: Type.Optional(
      Type.Intersect([
        MetricStreamFiltersSchema,
        Type.Any({
          description:
            '<p>If you specify this parameter, the stream sends metrics from all metric namespaces except for the namespaces that you specify here.</p> <p>You cannot include <code>ExcludeFilters</code> and <code>IncludeFilters</code> in the same operation.</p>',
        }),
      ]),
    ),
    FirehoseArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the Amazon Kinesis Data Firehose delivery stream to use for this metric stream. This Amazon Kinesis Data Firehose delivery stream must already exist and must be in the same account as the metric stream.',
      }),
    ]),
    RoleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          '<p>The ARN of an IAM role that this metric stream will use to access Amazon Kinesis Data Firehose resources. This IAM role must already exist and must be in the same account as the metric stream. This IAM role must include the following permissions:</p> <ul> <li> <p>firehose:PutRecord</p> </li> <li> <p>firehose:PutRecordBatch</p> </li> </ul>',
      }),
    ]),
    OutputFormat: Type.Intersect([
      MetricStreamOutputFormatSchema,
      Type.Any({
        description:
          'The output format for the stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>. For more information about metric stream output formats, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams-formats.html"> Metric streams output formats</a>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs to associate with the metric stream. You can associate as many as 50 tags with a metric stream.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>You can use this parameter only when you are creating a new metric stream. If you are using this operation to update an existing metric stream, any tags you specify in this parameter are ignored. To change the tags of an existing metric stream, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
        }),
      ]),
    ),
    StatisticsConfigurations: Type.Optional(
      Type.Intersect([
        MetricStreamStatisticsConfigurationsSchema,
        Type.Any({
          description:
            '<p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use this parameter to have the metric stream also send additional statistics in the stream. This array can have up to 100 members.</p> <p>For each entry in this array, you specify one or more metrics and the list of additional statistics to stream for those metrics. The additional statistics that you can stream depend on the stream\'s <code>OutputFormat</code>. If the <code>OutputFormat</code> is <code>json</code>, you can stream any additional statistic that is supported by CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. If the <code>OutputFormat</code> is <code>opentelemetry0.7</code>, you can stream percentile statistics such as p95, p99.9, and so on.</p>',
        }),
      ]),
    ),
    IncludeLinkedAccountsMetrics: Type.Optional(
      Type.Intersect([
        IncludeLinkedAccountsMetricsSchema,
        Type.Any({
          description:
            'If you are creating a metric stream in a monitoring account, specify <code>true</code> to include metrics from source accounts in the metric stream.',
        }),
      ]),
    ),
  },
  { ref: 'PutMetricStreamInput' },
)

export type PutMetricStreamInput = Static<typeof PutMetricStreamInputSchema>

export const SetAlarmStateInputSchema = Type.Object(
  {
    AlarmName: Type.Intersect([
      AlarmNameSchema,
      Type.Any({ description: 'The name of the alarm.' }),
    ]),
    StateValue: Type.Intersect([
      StateValueSchema,
      Type.Any({ description: 'The value of the state.' }),
    ]),
    StateReason: Type.Intersect([
      StateReasonSchema,
      Type.Any({
        description: 'The reason that this alarm is set to this specific state, in text format.',
      }),
    ]),
    StateReasonData: Type.Optional(
      Type.Intersect([
        StateReasonDataSchema,
        Type.Any({
          description:
            '<p>The reason that this alarm is set to this specific state, in JSON format.</p> <p>For SNS or EC2 alarm actions, this is just informational. But for EC2 Auto Scaling or application Auto Scaling alarm actions, the Auto Scaling policy uses the information in this field to take the correct action.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SetAlarmStateInput' },
)

export type SetAlarmStateInput = Static<typeof SetAlarmStateInputSchema>

export const StartMetricStreamsInputSchema = Type.Object(
  {
    Names: Type.Intersect([
      MetricStreamNamesSchema,
      Type.Any({
        description:
          '<p>The array of the names of metric streams to start streaming.</p> <p>This is an "all or nothing" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will start streaming.</p>',
      }),
    ]),
  },
  { ref: 'StartMetricStreamsInput' },
)

export type StartMetricStreamsInput = Static<typeof StartMetricStreamsInputSchema>

export const StopMetricStreamsInputSchema = Type.Object(
  {
    Names: Type.Intersect([
      MetricStreamNamesSchema,
      Type.Any({
        description:
          '<p>The array of the names of metric streams to stop streaming.</p> <p>This is an "all or nothing" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will stop streaming.</p>',
      }),
    ]),
  },
  { ref: 'StopMetricStreamsInput' },
)

export type StopMetricStreamsInput = Static<typeof StopMetricStreamsInputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          '<p>The ARN of the CloudWatch resource that you\'re adding tags to.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The list of key-value pairs to associate with the alarm.' }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          '<p>The ARN of the CloudWatch resource that you\'re removing tags from.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The list of tag keys to remove from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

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
