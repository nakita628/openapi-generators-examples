import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AlarmNameSchema = z.string().min(1).max(255).meta({ ref: 'AlarmName' })

export type AlarmName = z.infer<typeof AlarmNameSchema>

export const ResourceNotFoundSchema = z.any().meta({ ref: 'ResourceNotFound' })

export type ResourceNotFound = z.infer<typeof ResourceNotFoundSchema>

export const DeleteAnomalyDetectorOutputSchema = z
  .object({})
  .meta({ ref: 'DeleteAnomalyDetectorOutput' })

export type DeleteAnomalyDetectorOutput = z.infer<typeof DeleteAnomalyDetectorOutputSchema>

export const DimensionNameSchema = z.string().min(1).max(255).meta({ ref: 'DimensionName' })

export type DimensionName = z.infer<typeof DimensionNameSchema>

export const DimensionValueSchema = z.string().min(1).max(1024).meta({ ref: 'DimensionValue' })

export type DimensionValue = z.infer<typeof DimensionValueSchema>

export const DimensionSchema = z
  .object({
    Name: z.intersection(
      DimensionNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the dimension. Dimension names must contain only ASCII characters, must include at least one non-whitespace character, and cannot start with a colon (<code>:</code>). ASCII control characters are not supported as part of dimension names.',
        }),
    ),
    Value: z.intersection(
      DimensionValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the dimension. Dimension values must contain only ASCII characters and must include at least one non-whitespace character. ASCII control characters are not supported as part of dimension values.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A dimension is a name/value pair that is part of the identity of a metric. Because dimensions are part of the unique identifier for a metric, whenever you add a unique name/value pair to one of your metrics, you are creating a new variation of that metric. For example, many Amazon EC2 metrics publish <code>InstanceId</code> as a dimension name, and the actual instance ID as the value for that dimension.</p> <p>You can assign up to 30 dimensions to a metric.</p>',
  })
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const NamespaceSchema = z
  .string()
  .regex(/[^:].*/)
  .min(1)
  .max(255)
  .meta({ ref: 'Namespace' })

export type Namespace = z.infer<typeof NamespaceSchema>

export const MetricNameSchema = z.string().min(1).max(255).meta({ ref: 'MetricName' })

export type MetricName = z.infer<typeof MetricNameSchema>

export const DimensionsSchema = z.array(DimensionSchema).max(30).meta({ ref: 'Dimensions' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const AnomalyDetectorMetricStatSchema = z
  .string()
  .regex(
    /(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\d{1,2}(\.\d{0,10})?|100)|[ou]\d+(\.\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\(((((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?:((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%|((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%:(((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?)\)|(TM|TC|TS|WM|PR)\(((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)):((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?|((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?:(\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))\)/,
  )
  .max(50)
  .meta({ ref: 'AnomalyDetectorMetricStat' })

export type AnomalyDetectorMetricStat = z.infer<typeof AnomalyDetectorMetricStatSchema>

export const MetricIdSchema = z.string().min(1).max(255).meta({ ref: 'MetricId' })

export type MetricId = z.infer<typeof MetricIdSchema>

export const MetricSchema = z
  .object({
    Namespace: z
      .intersection(NamespaceSchema, z.any().meta({ description: 'The namespace of the metric.' }))
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z.any().meta({ description: 'The name of the metric. This is a required field.' }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z.any().meta({ description: 'The dimensions for the metric.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a specific metric.' })
  .meta({ ref: 'Metric' })

export type Metric = z.infer<typeof MetricSchema>

export const PeriodSchema = z.int().min(1).meta({ ref: 'Period' })

export type Period = z.infer<typeof PeriodSchema>

export const StatSchema = z.string().meta({ ref: 'Stat' })

export type Stat = z.infer<typeof StatSchema>

export const StandardUnitSchema = z
  .enum([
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
  .meta({ ref: 'StandardUnit' })

export type StandardUnit = z.infer<typeof StandardUnitSchema>

export const MetricStatSchema = z
  .object({
    Metric: z.intersection(
      MetricSchema,
      z
        .any()
        .meta({
          description:
            'The metric to return, including the metric name, namespace, and dimensions.',
        }),
    ),
    Period: z.intersection(
      PeriodSchema,
      z
        .any()
        .meta({
          description:
            '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
        }),
    ),
    Stat: z.intersection(
      StatSchema,
      z
        .any()
        .meta({
          description:
            'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
        }),
    ),
    Unit: z
      .intersection(
        StandardUnitSchema,
        z
          .any()
          .meta({
            description:
              '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure defines the metric to be returned, along with the statistics, period, and units.',
  })
  .meta({ ref: 'MetricStat' })

export type MetricStat = z.infer<typeof MetricStatSchema>

export const MetricExpressionSchema = z.string().min(1).max(2048).meta({ ref: 'MetricExpression' })

export type MetricExpression = z.infer<typeof MetricExpressionSchema>

export const MetricLabelSchema = z.string().meta({ ref: 'MetricLabel' })

export type MetricLabel = z.infer<typeof MetricLabelSchema>

export const ReturnDataSchema = z.boolean().meta({ ref: 'ReturnData' })

export type ReturnData = z.infer<typeof ReturnDataSchema>

export const AccountIdSchema = z.string().min(1).max(255).meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const MetricDataQuerySchema = z
  .object({
    Id: z.intersection(
      MetricIdSchema,
      z
        .any()
        .meta({
          description:
            'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
        }),
    ),
    MetricStat: z
      .intersection(
        MetricStatSchema,
        z
          .any()
          .meta({
            description:
              '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
          }),
      )
      .exactOptional(),
    Expression: z
      .intersection(
        MetricExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
          }),
      )
      .exactOptional(),
    Label: z
      .intersection(
        MetricLabelSchema,
        z
          .any()
          .meta({
            description:
              '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
          }),
      )
      .exactOptional(),
    ReturnData: z
      .intersection(
        ReturnDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
          }),
      )
      .exactOptional(),
    Period: z
      .intersection(
        PeriodSchema,
        z
          .any()
          .meta({
            description:
              'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
  })
  .meta({ ref: 'MetricDataQuery' })

export type MetricDataQuery = z.infer<typeof MetricDataQuerySchema>

export const MetricDataQueriesSchema = z
  .array(MetricDataQuerySchema)
  .meta({ ref: 'MetricDataQueries' })

export type MetricDataQueries = z.infer<typeof MetricDataQueriesSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServiceFaultSchema = z.any().meta({ ref: 'InternalServiceFault' })

export type InternalServiceFault = z.infer<typeof InternalServiceFaultSchema>

export const InvalidParameterValueExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidParameterValueException' })

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const MissingRequiredParameterExceptionSchema = z
  .any()
  .meta({ ref: 'MissingRequiredParameterException' })

export type MissingRequiredParameterException = z.infer<
  typeof MissingRequiredParameterExceptionSchema
>

export const InvalidParameterCombinationExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidParameterCombinationException' })

export type InvalidParameterCombinationException = z.infer<
  typeof InvalidParameterCombinationExceptionSchema
>

export const DeleteDashboardsOutputSchema = z.object({}).meta({ ref: 'DeleteDashboardsOutput' })

export type DeleteDashboardsOutput = z.infer<typeof DeleteDashboardsOutputSchema>

export const DashboardNameSchema = z.string().meta({ ref: 'DashboardName' })

export type DashboardName = z.infer<typeof DashboardNameSchema>

export const DashboardNotFoundErrorSchema = z.any().meta({ ref: 'DashboardNotFoundError' })

export type DashboardNotFoundError = z.infer<typeof DashboardNotFoundErrorSchema>

export const FailureResourceSchema = z.string().meta({ ref: 'FailureResource' })

export type FailureResource = z.infer<typeof FailureResourceSchema>

export const ExceptionTypeSchema = z.string().meta({ ref: 'ExceptionType' })

export type ExceptionType = z.infer<typeof ExceptionTypeSchema>

export const FailureCodeSchema = z.string().meta({ ref: 'FailureCode' })

export type FailureCode = z.infer<typeof FailureCodeSchema>

export const FailureDescriptionSchema = z.string().meta({ ref: 'FailureDescription' })

export type FailureDescription = z.infer<typeof FailureDescriptionSchema>

export const PartialFailureSchema = z
  .object({
    FailureResource: z
      .intersection(
        FailureResourceSchema,
        z.any().meta({ description: 'The specified rule that could not be deleted.' }),
      )
      .exactOptional(),
    ExceptionType: z
      .intersection(ExceptionTypeSchema, z.any().meta({ description: 'The type of error.' }))
      .exactOptional(),
    FailureCode: z
      .intersection(FailureCodeSchema, z.any().meta({ description: 'The code of the error.' }))
      .exactOptional(),
    FailureDescription: z
      .intersection(
        FailureDescriptionSchema,
        z.any().meta({ description: 'A description of the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This array is empty if the API operation was successful for all the rules specified in the request. If the operation could not process one of the rules, the following data is returned for each of those rules.',
  })
  .meta({ ref: 'PartialFailure' })

export type PartialFailure = z.infer<typeof PartialFailureSchema>

export const BatchFailuresSchema = z.array(PartialFailureSchema).meta({ ref: 'BatchFailures' })

export type BatchFailures = z.infer<typeof BatchFailuresSchema>

export const DeleteInsightRulesOutputSchema = z
  .object({
    Failures: z
      .intersection(
        BatchFailuresSchema,
        z
          .any()
          .meta({
            description:
              'An array listing the rules that could not be deleted. You cannot delete built-in rules.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteInsightRulesOutput' })

export type DeleteInsightRulesOutput = z.infer<typeof DeleteInsightRulesOutputSchema>

export const InsightRuleNameSchema = z
  .string()
  .regex(/[\x20-\x7E]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'InsightRuleName' })

export type InsightRuleName = z.infer<typeof InsightRuleNameSchema>

export const DeleteMetricStreamOutputSchema = z.object({}).meta({ ref: 'DeleteMetricStreamOutput' })

export type DeleteMetricStreamOutput = z.infer<typeof DeleteMetricStreamOutputSchema>

export const AlarmTypeSchema = z.enum(['CompositeAlarm', 'MetricAlarm']).meta({ ref: 'AlarmType' })

export type AlarmType = z.infer<typeof AlarmTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const HistoryItemTypeSchema = z
  .enum(['ConfigurationUpdate', 'StateUpdate', 'Action'])
  .meta({ ref: 'HistoryItemType' })

export type HistoryItemType = z.infer<typeof HistoryItemTypeSchema>

export const HistorySummarySchema = z.string().min(1).max(255).meta({ ref: 'HistorySummary' })

export type HistorySummary = z.infer<typeof HistorySummarySchema>

export const HistoryDataSchema = z.string().min(1).max(4095).meta({ ref: 'HistoryData' })

export type HistoryData = z.infer<typeof HistoryDataSchema>

export const AlarmHistoryItemSchema = z
  .object({
    AlarmName: z
      .intersection(
        AlarmNameSchema,
        z.any().meta({ description: 'The descriptive name for the alarm.' }),
      )
      .exactOptional(),
    AlarmType: z
      .intersection(
        AlarmTypeSchema,
        z.any().meta({ description: 'The type of alarm, either metric alarm or composite alarm.' }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time stamp for the alarm history item.' }),
      )
      .exactOptional(),
    HistoryItemType: z
      .intersection(
        HistoryItemTypeSchema,
        z.any().meta({ description: 'The type of alarm history item.' }),
      )
      .exactOptional(),
    HistorySummary: z
      .intersection(
        HistorySummarySchema,
        z.any().meta({ description: 'A summary of the alarm history, in text format.' }),
      )
      .exactOptional(),
    HistoryData: z
      .intersection(
        HistoryDataSchema,
        z.any().meta({ description: 'Data about the alarm, in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the history of a specific alarm.' })
  .meta({ ref: 'AlarmHistoryItem' })

export type AlarmHistoryItem = z.infer<typeof AlarmHistoryItemSchema>

export const AlarmHistoryItemsSchema = z
  .array(AlarmHistoryItemSchema)
  .meta({ ref: 'AlarmHistoryItems' })

export type AlarmHistoryItems = z.infer<typeof AlarmHistoryItemsSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeAlarmHistoryOutputSchema = z
  .object({
    AlarmHistoryItems: z
      .intersection(
        AlarmHistoryItemsSchema,
        z.any().meta({ description: 'The alarm histories, in JSON format.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description: 'The token that marks the start of the next batch of returned results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmHistoryOutput' })

export type DescribeAlarmHistoryOutput = z.infer<typeof DescribeAlarmHistoryOutputSchema>

export const InvalidNextTokenSchema = z.any().meta({ ref: 'InvalidNextToken' })

export type InvalidNextToken = z.infer<typeof InvalidNextTokenSchema>

export const ActionsEnabledSchema = z.boolean().meta({ ref: 'ActionsEnabled' })

export type ActionsEnabled = z.infer<typeof ActionsEnabledSchema>

export const ResourceNameSchema = z.string().min(1).max(1024).meta({ ref: 'ResourceName' })

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ResourceListSchema = z.array(ResourceNameSchema).max(5).meta({ ref: 'ResourceList' })

export type ResourceList = z.infer<typeof ResourceListSchema>

export const AlarmArnSchema = z.string().min(1).max(1600).meta({ ref: 'AlarmArn' })

export type AlarmArn = z.infer<typeof AlarmArnSchema>

export const AlarmDescriptionSchema = z.string().min(0).max(1024).meta({ ref: 'AlarmDescription' })

export type AlarmDescription = z.infer<typeof AlarmDescriptionSchema>

export const AlarmRuleSchema = z.string().min(1).max(10240).meta({ ref: 'AlarmRule' })

export type AlarmRule = z.infer<typeof AlarmRuleSchema>

export const StateReasonSchema = z.string().min(0).max(1023).meta({ ref: 'StateReason' })

export type StateReason = z.infer<typeof StateReasonSchema>

export const StateReasonDataSchema = z.string().min(0).max(4000).meta({ ref: 'StateReasonData' })

export type StateReasonData = z.infer<typeof StateReasonDataSchema>

export const StateValueSchema = z
  .enum(['OK', 'ALARM', 'INSUFFICIENT_DATA'])
  .meta({ ref: 'StateValue' })

export type StateValue = z.infer<typeof StateValueSchema>

export const ActionsSuppressedBySchema = z
  .enum(['WaitPeriod', 'ExtensionPeriod', 'Alarm'])
  .meta({ ref: 'ActionsSuppressedBy' })

export type ActionsSuppressedBy = z.infer<typeof ActionsSuppressedBySchema>

export const ActionsSuppressedReasonSchema = z
  .string()
  .min(0)
  .max(1024)
  .meta({ ref: 'ActionsSuppressedReason' })

export type ActionsSuppressedReason = z.infer<typeof ActionsSuppressedReasonSchema>

export const SuppressorPeriodSchema = z.int().meta({ ref: 'SuppressorPeriod' })

export type SuppressorPeriod = z.infer<typeof SuppressorPeriodSchema>

export const CompositeAlarmSchema = z
  .object({
    ActionsEnabled: z
      .intersection(
        ActionsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether actions should be executed during any changes to the alarm state.',
          }),
      )
      .exactOptional(),
    AlarmActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The actions to execute when this alarm transitions to the ALARM state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    AlarmArn: z
      .intersection(
        AlarmArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      )
      .exactOptional(),
    AlarmConfigurationUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time stamp of the last update to the alarm configuration.' }),
      )
      .exactOptional(),
    AlarmDescription: z
      .intersection(
        AlarmDescriptionSchema,
        z.any().meta({ description: 'The description of the alarm.' }),
      )
      .exactOptional(),
    AlarmName: z
      .intersection(AlarmNameSchema, z.any().meta({ description: 'The name of the alarm.' }))
      .exactOptional(),
    AlarmRule: z
      .intersection(
        AlarmRuleSchema,
        z.any().meta({ description: 'The rule that this alarm uses to evaluate its alarm state.' }),
      )
      .exactOptional(),
    InsufficientDataActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    OKActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The actions to execute when this alarm transitions to the OK state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        StateReasonSchema,
        z.any().meta({ description: 'An explanation for the alarm state, in text format.' }),
      )
      .exactOptional(),
    StateReasonData: z
      .intersection(
        StateReasonDataSchema,
        z.any().meta({ description: 'An explanation for the alarm state, in JSON format.' }),
      )
      .exactOptional(),
    StateUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "Tracks the timestamp of any state update, even if <code>StateValue</code> doesn't change.",
          }),
      )
      .exactOptional(),
    StateValue: z
      .intersection(
        StateValueSchema,
        z.any().meta({ description: 'The state value for the alarm.' }),
      )
      .exactOptional(),
    StateTransitionedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              " The timestamp of the last change to the alarm's <code>StateValue</code>. ",
          }),
      )
      .exactOptional(),
    ActionsSuppressedBy: z
      .intersection(
        ActionsSuppressedBySchema,
        z
          .any()
          .meta({
            description:
              ' When the value is <code>ALARM</code>, it means that the actions are suppressed because the suppressor alarm is in <code>ALARM</code> When the value is <code>WaitPeriod</code>, it means that the actions are suppressed because the composite alarm is waiting for the suppressor alarm to go into into the <code>ALARM</code> state. The maximum waiting time is as specified in <code>ActionsSuppressorWaitPeriod</code>. After this time, the composite alarm performs its actions. When the value is <code>ExtensionPeriod</code>, it means that the actions are suppressed because the composite alarm is waiting after the suppressor alarm went out of the <code>ALARM</code> state. The maximum waiting time is as specified in <code>ActionsSuppressorExtensionPeriod</code>. After this time, the composite alarm performs its actions. ',
          }),
      )
      .exactOptional(),
    ActionsSuppressedReason: z
      .intersection(
        ActionsSuppressedReasonSchema,
        z.any().meta({ description: ' Captures the reason for action suppression. ' }),
      )
      .exactOptional(),
    ActionsSuppressor: z
      .intersection(
        AlarmArnSchema,
        z
          .any()
          .meta({
            description:
              ' Actions will be suppressed if the suppressor alarm is in the <code>ALARM</code> state. <code>ActionsSuppressor</code> can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ',
          }),
      )
      .exactOptional(),
    ActionsSuppressorWaitPeriod: z
      .intersection(
        SuppressorPeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>WaitPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
          }),
      )
      .exactOptional(),
    ActionsSuppressorExtensionPeriod: z
      .intersection(
        SuppressorPeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>ExtensionPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details about a composite alarm.' })
  .meta({ ref: 'CompositeAlarm' })

export type CompositeAlarm = z.infer<typeof CompositeAlarmSchema>

export const CompositeAlarmsSchema = z.array(CompositeAlarmSchema).meta({ ref: 'CompositeAlarms' })

export type CompositeAlarms = z.infer<typeof CompositeAlarmsSchema>

export const StatisticSchema = z
  .enum(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'])
  .meta({ ref: 'Statistic' })

export type Statistic = z.infer<typeof StatisticSchema>

export const ExtendedStatisticSchema = z.string().meta({ ref: 'ExtendedStatistic' })

export type ExtendedStatistic = z.infer<typeof ExtendedStatisticSchema>

export const EvaluationPeriodsSchema = z.int().min(1).meta({ ref: 'EvaluationPeriods' })

export type EvaluationPeriods = z.infer<typeof EvaluationPeriodsSchema>

export const DatapointsToAlarmSchema = z.int().min(1).meta({ ref: 'DatapointsToAlarm' })

export type DatapointsToAlarm = z.infer<typeof DatapointsToAlarmSchema>

export const ThresholdSchema = z.number().meta({ ref: 'Threshold' })

export type Threshold = z.infer<typeof ThresholdSchema>

export const ComparisonOperatorSchema = z
  .enum([
    'GreaterThanOrEqualToThreshold',
    'GreaterThanThreshold',
    'LessThanThreshold',
    'LessThanOrEqualToThreshold',
    'LessThanLowerOrGreaterThanUpperThreshold',
    'LessThanLowerThreshold',
    'GreaterThanUpperThreshold',
  ])
  .meta({ ref: 'ComparisonOperator' })

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const TreatMissingDataSchema = z.string().min(1).max(255).meta({ ref: 'TreatMissingData' })

export type TreatMissingData = z.infer<typeof TreatMissingDataSchema>

export const EvaluateLowSampleCountPercentileSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ ref: 'EvaluateLowSampleCountPercentile' })

export type EvaluateLowSampleCountPercentile = z.infer<
  typeof EvaluateLowSampleCountPercentileSchema
>

export const EvaluationStateSchema = z.literal('PARTIAL_DATA').meta({ ref: 'EvaluationState' })

export type EvaluationState = z.infer<typeof EvaluationStateSchema>

export const MetricAlarmSchema = z
  .object({
    AlarmName: z
      .intersection(AlarmNameSchema, z.any().meta({ description: 'The name of the alarm.' }))
      .exactOptional(),
    AlarmArn: z
      .intersection(
        AlarmArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      )
      .exactOptional(),
    AlarmDescription: z
      .intersection(
        AlarmDescriptionSchema,
        z.any().meta({ description: 'The description of the alarm.' }),
      )
      .exactOptional(),
    AlarmConfigurationUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time stamp of the last update to the alarm configuration.' }),
      )
      .exactOptional(),
    ActionsEnabled: z
      .intersection(
        ActionsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether actions should be executed during any changes to the alarm state.',
          }),
      )
      .exactOptional(),
    OKActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The actions to execute when this alarm transitions to the <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    AlarmActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    InsufficientDataActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    StateValue: z
      .intersection(
        StateValueSchema,
        z.any().meta({ description: 'The state value for the alarm.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        StateReasonSchema,
        z.any().meta({ description: 'An explanation for the alarm state, in text format.' }),
      )
      .exactOptional(),
    StateReasonData: z
      .intersection(
        StateReasonDataSchema,
        z.any().meta({ description: 'An explanation for the alarm state, in JSON format.' }),
      )
      .exactOptional(),
    StateUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp of the last update to the value of either the <code>StateValue</code> or <code>EvaluationState</code> parameters.',
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the metric associated with the alarm, if this is an alarm based on a single metric.',
          }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        NamespaceSchema,
        z.any().meta({ description: 'The namespace of the metric associated with the alarm.' }),
      )
      .exactOptional(),
    Statistic: z
      .intersection(
        StatisticSchema,
        z
          .any()
          .meta({
            description:
              'The statistic for the metric associated with the alarm, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>.',
          }),
      )
      .exactOptional(),
    ExtendedStatistic: z
      .intersection(
        ExtendedStatisticSchema,
        z
          .any()
          .meta({
            description:
              'The percentile statistic for the metric associated with the alarm. Specify a value between p0.0 and p100.',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z.any().meta({ description: 'The dimensions for the metric associated with the alarm.' }),
      )
      .exactOptional(),
    Period: z
      .intersection(
        PeriodSchema,
        z
          .any()
          .meta({ description: 'The period, in seconds, over which the statistic is applied.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        StandardUnitSchema,
        z.any().meta({ description: 'The unit of the metric associated with the alarm.' }),
      )
      .exactOptional(),
    EvaluationPeriods: z
      .intersection(
        EvaluationPeriodsSchema,
        z
          .any()
          .meta({
            description:
              'The number of periods over which data is compared to the specified threshold.',
          }),
      )
      .exactOptional(),
    DatapointsToAlarm: z
      .intersection(
        DatapointsToAlarmSchema,
        z
          .any()
          .meta({
            description: 'The number of data points that must be breaching to trigger the alarm.',
          }),
      )
      .exactOptional(),
    Threshold: z
      .intersection(
        ThresholdSchema,
        z.any().meta({ description: 'The value to compare with the specified statistic.' }),
      )
      .exactOptional(),
    ComparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z
          .any()
          .meta({
            description:
              'The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.',
          }),
      )
      .exactOptional(),
    TreatMissingData: z
      .intersection(
        TreatMissingDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets how this alarm is to handle missing data points. The valid values are <code>breaching</code>, <code>notBreaching</code>, <code>ignore</code>, and <code>missing</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data">Configuring how CloudWatch alarms treat missing data</a>.</p> <p>If this parameter is omitted, the default behavior of <code>missing</code> is used.</p>',
          }),
      )
      .exactOptional(),
    EvaluateLowSampleCountPercentile: z
      .intersection(
        EvaluateLowSampleCountPercentileSchema,
        z
          .any()
          .meta({
            description:
              'Used only for alarms based on percentiles. If <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If <code>evaluate</code> or this parameter is not used, the alarm is always evaluated and possibly changes state no matter how many data points are available.',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricDataQueriesSchema,
        z
          .any()
          .meta({
            description:
              'An array of MetricDataQuery structures, used in an alarm based on a metric math expression. Each structure either retrieves a metric or performs a math expression. One item in the Metrics array is the math expression that the alarm watches. This expression by designated by having <code>ReturnData</code> set to true.',
          }),
      )
      .exactOptional(),
    ThresholdMetricId: z
      .intersection(
        MetricIdSchema,
        z
          .any()
          .meta({
            description:
              'In an alarm based on an anomaly detection model, this is the ID of the <code>ANOMALY_DETECTION_BAND</code> function used as the threshold for the alarm.',
          }),
      )
      .exactOptional(),
    EvaluationState: z
      .intersection(
        EvaluationStateSchema,
        z
          .any()
          .meta({
            description:
              'If the value of this field is <code>PARTIAL_DATA</code>, the alarm is being evaluated based on only partial data. This happens if the query used for the alarm returns more than 10,000 metrics. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Metrics_Insights_Alarm.html">Create alarms on Metrics Insights queries</a>.',
          }),
      )
      .exactOptional(),
    StateTransitionedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The date and time that the alarm's <code>StateValue</code> most recently changed.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details about a metric alarm.' })
  .meta({ ref: 'MetricAlarm' })

export type MetricAlarm = z.infer<typeof MetricAlarmSchema>

export const MetricAlarmsSchema = z.array(MetricAlarmSchema).meta({ ref: 'MetricAlarms' })

export type MetricAlarms = z.infer<typeof MetricAlarmsSchema>

export const DescribeAlarmsOutputSchema = z
  .object({
    CompositeAlarms: z
      .intersection(
        CompositeAlarmsSchema,
        z
          .any()
          .meta({
            description: 'The information about any composite alarms returned by the operation.',
          }),
      )
      .exactOptional(),
    MetricAlarms: z
      .intersection(
        MetricAlarmsSchema,
        z
          .any()
          .meta({
            description: 'The information about any metric alarms returned by the operation.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description: 'The token that marks the start of the next batch of returned results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmsOutput' })

export type DescribeAlarmsOutput = z.infer<typeof DescribeAlarmsOutputSchema>

export const DescribeAlarmsForMetricOutputSchema = z
  .object({
    MetricAlarms: z
      .intersection(
        MetricAlarmsSchema,
        z.any().meta({ description: 'The information for each alarm with the specified metric.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmsForMetricOutput' })

export type DescribeAlarmsForMetricOutput = z.infer<typeof DescribeAlarmsForMetricOutputSchema>

export const RangeSchema = z
  .object({
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The start time of the range to exclude. The format is <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
        }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The end time of the range to exclude. The format is <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
        }),
    ),
  })
  .meta({
    description:
      'Specifies one range of days or times to exclude from use for training an anomaly detection model.',
  })
  .meta({ ref: 'Range' })

export type Range = z.infer<typeof RangeSchema>

export const AnomalyDetectorExcludedTimeRangesSchema = z
  .array(RangeSchema)
  .meta({ ref: 'AnomalyDetectorExcludedTimeRanges' })

export type AnomalyDetectorExcludedTimeRanges = z.infer<
  typeof AnomalyDetectorExcludedTimeRangesSchema
>

export const AnomalyDetectorMetricTimezoneSchema = z
  .string()
  .regex(/.*/)
  .max(50)
  .meta({ ref: 'AnomalyDetectorMetricTimezone' })

export type AnomalyDetectorMetricTimezone = z.infer<typeof AnomalyDetectorMetricTimezoneSchema>

export const AnomalyDetectorConfigurationSchema = z
  .object({
    ExcludedTimeRanges: z
      .intersection(
        AnomalyDetectorExcludedTimeRangesSchema,
        z
          .any()
          .meta({
            description:
              "An array of time ranges to exclude from use when the anomaly detection model is trained. Use this to make sure that events that could cause unusual values for the metric, such as deployments, aren't used when CloudWatch creates the model.",
          }),
      )
      .exactOptional(),
    MetricTimezone: z
      .intersection(
        AnomalyDetectorMetricTimezoneSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time zone to use for the metric. This is useful to enable the model to automatically account for daylight savings time changes if the metric is sensitive to such time changes.</p> <p>To specify a time zone, use the name of the time zone as specified in the standard tz database. For more information, see <a href="https://en.wikipedia.org/wiki/Tz_database">tz database</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
  })
  .meta({ ref: 'AnomalyDetectorConfiguration' })

export type AnomalyDetectorConfiguration = z.infer<typeof AnomalyDetectorConfigurationSchema>

export const AnomalyDetectorStateValueSchema = z
  .enum(['PENDING_TRAINING', 'TRAINED_INSUFFICIENT_DATA', 'TRAINED'])
  .meta({ ref: 'AnomalyDetectorStateValue' })

export type AnomalyDetectorStateValue = z.infer<typeof AnomalyDetectorStateValueSchema>

export const SingleMetricAnomalyDetectorSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description: 'The namespace of the metric to create the anomaly detection model for.',
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the metric to create the anomaly detection model for.',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description: 'The metric dimensions to create the anomaly detection model for.',
          }),
      )
      .exactOptional(),
    Stat: z
      .intersection(
        AnomalyDetectorMetricStatSchema,
        z
          .any()
          .meta({
            description: 'The statistic to use for the metric and anomaly detection model.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
  })
  .meta({ ref: 'SingleMetricAnomalyDetector' })

export type SingleMetricAnomalyDetector = z.infer<typeof SingleMetricAnomalyDetectorSchema>

export const MetricMathAnomalyDetectorSchema = z
  .object({
    MetricDataQueries: z
      .intersection(
        MetricDataQueriesSchema,
        z
          .any()
          .meta({
            description:
              'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
  })
  .meta({ ref: 'MetricMathAnomalyDetector' })

export type MetricMathAnomalyDetector = z.infer<typeof MetricMathAnomalyDetectorSchema>

export const AnomalyDetectorSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The namespace of the metric associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Namespace property.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the metric associated with the anomaly detection model.Use SingleMetricAnomalyDetector.MetricName property.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              'The metric dimensions associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Dimensions property.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Stat: z
      .intersection(
        AnomalyDetectorMetricStatSchema,
        z
          .any()
          .meta({
            description:
              'The statistic associated with the anomaly detection model.Use SingleMetricAnomalyDetector.Stat property.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Configuration: z
      .intersection(
        AnomalyDetectorConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model, and the time zone to use for the metric.',
          }),
      )
      .exactOptional(),
    StateValue: z
      .intersection(
        AnomalyDetectorStateValueSchema,
        z
          .any()
          .meta({
            description:
              "The current status of the anomaly detector's training. The possible values are <code>TRAINED | PENDING_TRAINING | TRAINED_INSUFFICIENT_DATA</code> ",
          }),
      )
      .exactOptional(),
    SingleMetricAnomalyDetector: z
      .intersection(
        SingleMetricAnomalyDetectorSchema,
        z
          .any()
          .meta({ description: 'The CloudWatch metric and statistic for this anomaly detector.' }),
      )
      .exactOptional(),
    MetricMathAnomalyDetector: z
      .intersection(
        MetricMathAnomalyDetectorSchema,
        z
          .any()
          .meta({
            description: 'The CloudWatch metric math expression for this anomaly detector.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An anomaly detection model associated with a particular CloudWatch metric, statistic, or metric math expression. You can use the model to display a band of expected, normal values when the metric is graphed.',
  })
  .meta({ ref: 'AnomalyDetector' })

export type AnomalyDetector = z.infer<typeof AnomalyDetectorSchema>

export const AnomalyDetectorsSchema = z
  .array(AnomalyDetectorSchema)
  .meta({ ref: 'AnomalyDetectors' })

export type AnomalyDetectors = z.infer<typeof AnomalyDetectorsSchema>

export const DescribeAnomalyDetectorsOutputSchema = z
  .object({
    AnomalyDetectors: z
      .intersection(
        AnomalyDetectorsSchema,
        z
          .any()
          .meta({ description: 'The list of anomaly detection models returned by the operation.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent operation to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAnomalyDetectorsOutput' })

export type DescribeAnomalyDetectorsOutput = z.infer<typeof DescribeAnomalyDetectorsOutputSchema>

export const AnomalyDetectorTypeSchema = z
  .enum(['SINGLE_METRIC', 'METRIC_MATH'])
  .meta({ ref: 'AnomalyDetectorType' })

export type AnomalyDetectorType = z.infer<typeof AnomalyDetectorTypeSchema>

export const InsightRuleStateSchema = z
  .string()
  .regex(/[\x20-\x7E]+/)
  .min(1)
  .max(32)
  .meta({ ref: 'InsightRuleState' })

export type InsightRuleState = z.infer<typeof InsightRuleStateSchema>

export const InsightRuleSchemaSchema = z.string().meta({ ref: 'InsightRuleSchema' })

export type InsightRuleSchema = z.infer<typeof InsightRuleSchemaSchema>

export const InsightRuleDefinitionSchema = z
  .string()
  .regex(/[\x00-\x7F]+/)
  .min(1)
  .max(8192)
  .meta({ ref: 'InsightRuleDefinition' })

export type InsightRuleDefinition = z.infer<typeof InsightRuleDefinitionSchema>

export const InsightRuleIsManagedSchema = z.boolean().meta({ ref: 'InsightRuleIsManaged' })

export type InsightRuleIsManaged = z.infer<typeof InsightRuleIsManagedSchema>

export const InsightRuleSchema = z
  .object({
    Name: z.intersection(
      InsightRuleNameSchema,
      z.any().meta({ description: 'The name of the rule.' }),
    ),
    State: z.intersection(
      InsightRuleStateSchema,
      z.any().meta({ description: 'Indicates whether the rule is enabled or disabled.' }),
    ),
    Schema: z.intersection(
      InsightRuleSchemaSchema,
      z
        .any()
        .meta({
          description:
            'For rules that you create, this is always <code>{"Name": "CloudWatchLogRule", "Version": 1}</code>. For managed rules, this is <code>{"Name": "ServiceLogRule", "Version": 1}</code> ',
        }),
    ),
    Definition: z.intersection(
      InsightRuleDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The definition of the rule, as a JSON object. The definition contains the keywords used to define contributors, the value to aggregate on if this rule returns a sum instead of a count, and the filters. For details on the valid syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-RuleSyntax.html">Contributor Insights Rule Syntax</a>.',
        }),
    ),
    ManagedRule: z
      .intersection(
        InsightRuleIsManagedSchema,
        z
          .any()
          .meta({ description: ' An optional built-in rule that Amazon Web Services manages. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure contains the definition for a Contributor Insights rule. For more information about this rule, see<a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html"> Using Constributor Insights to analyze high-cardinality data</a> in the <i>Amazon CloudWatch User Guide</i>.',
  })
  .meta({ ref: 'InsightRule' })

export type InsightRule = z.infer<typeof InsightRuleSchema>

export const InsightRulesSchema = z.array(InsightRuleSchema).meta({ ref: 'InsightRules' })

export type InsightRules = z.infer<typeof InsightRulesSchema>

export const DescribeInsightRulesOutputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If this parameter is present, it is a token that marks the start of the next batch of returned results. ',
          }),
      )
      .exactOptional(),
    InsightRules: z
      .intersection(
        InsightRulesSchema,
        z.any().meta({ description: 'The rules returned by the operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInsightRulesOutput' })

export type DescribeInsightRulesOutput = z.infer<typeof DescribeInsightRulesOutputSchema>

export const DisableInsightRulesOutputSchema = z
  .object({
    Failures: z
      .intersection(
        BatchFailuresSchema,
        z
          .any()
          .meta({
            description:
              'An array listing the rules that could not be disabled. You cannot disable built-in rules.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisableInsightRulesOutput' })

export type DisableInsightRulesOutput = z.infer<typeof DisableInsightRulesOutputSchema>

export const EnableInsightRulesOutputSchema = z
  .object({
    Failures: z
      .intersection(
        BatchFailuresSchema,
        z
          .any()
          .meta({
            description:
              'An array listing the rules that could not be enabled. You cannot disable or enable built-in rules.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'EnableInsightRulesOutput' })

export type EnableInsightRulesOutput = z.infer<typeof EnableInsightRulesOutputSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DashboardArnSchema = z.string().meta({ ref: 'DashboardArn' })

export type DashboardArn = z.infer<typeof DashboardArnSchema>

export const DashboardBodySchema = z.string().meta({ ref: 'DashboardBody' })

export type DashboardBody = z.infer<typeof DashboardBodySchema>

export const GetDashboardOutputSchema = z
  .object({
    DashboardArn: z
      .intersection(
        DashboardArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
      )
      .exactOptional(),
    DashboardBody: z
      .intersection(
        DashboardBodySchema,
        z
          .any()
          .meta({
            description:
              'The detailed information about the dashboard, including what widgets are included and their location on the dashboard. For more information about the <code>DashboardBody</code> syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html">Dashboard Body Structure and Syntax</a>. ',
          }),
      )
      .exactOptional(),
    DashboardName: z
      .intersection(
        DashboardNameSchema,
        z.any().meta({ description: 'The name of the dashboard.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDashboardOutput' })

export type GetDashboardOutput = z.infer<typeof GetDashboardOutputSchema>

export const InsightRuleContributorKeyLabelSchema = z
  .string()
  .meta({ ref: 'InsightRuleContributorKeyLabel' })

export type InsightRuleContributorKeyLabel = z.infer<typeof InsightRuleContributorKeyLabelSchema>

export const InsightRuleContributorKeyLabelsSchema = z
  .array(InsightRuleContributorKeyLabelSchema)
  .meta({ ref: 'InsightRuleContributorKeyLabels' })

export type InsightRuleContributorKeyLabels = z.infer<typeof InsightRuleContributorKeyLabelsSchema>

export const InsightRuleAggregationStatisticSchema = z
  .string()
  .meta({ ref: 'InsightRuleAggregationStatistic' })

export type InsightRuleAggregationStatistic = z.infer<typeof InsightRuleAggregationStatisticSchema>

export const InsightRuleUnboundDoubleSchema = z.number().meta({ ref: 'InsightRuleUnboundDouble' })

export type InsightRuleUnboundDouble = z.infer<typeof InsightRuleUnboundDoubleSchema>

export const InsightRuleUnboundLongSchema = z.int().meta({ ref: 'InsightRuleUnboundLong' })

export type InsightRuleUnboundLong = z.infer<typeof InsightRuleUnboundLongSchema>

export const InsightRuleContributorKeySchema = z.string().meta({ ref: 'InsightRuleContributorKey' })

export type InsightRuleContributorKey = z.infer<typeof InsightRuleContributorKeySchema>

export const InsightRuleContributorKeysSchema = z
  .array(InsightRuleContributorKeySchema)
  .meta({ ref: 'InsightRuleContributorKeys' })

export type InsightRuleContributorKeys = z.infer<typeof InsightRuleContributorKeysSchema>

export const InsightRuleContributorDatapointSchema = z
  .object({
    Timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of the data point.' }),
    ),
    ApproximateValue: z.intersection(
      InsightRuleUnboundDoubleSchema,
      z
        .any()
        .meta({
          description: 'The approximate value that this contributor added during this timestamp.',
        }),
    ),
  })
  .meta({
    description:
      '<p>One data point related to one contributor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_InsightRuleContributor.html">InsightRuleContributor</a>.</p>',
  })
  .meta({ ref: 'InsightRuleContributorDatapoint' })

export type InsightRuleContributorDatapoint = z.infer<typeof InsightRuleContributorDatapointSchema>

export const InsightRuleContributorDatapointsSchema = z
  .array(InsightRuleContributorDatapointSchema)
  .meta({ ref: 'InsightRuleContributorDatapoints' })

export type InsightRuleContributorDatapoints = z.infer<
  typeof InsightRuleContributorDatapointsSchema
>

export const InsightRuleContributorSchema = z
  .object({
    Keys: z.intersection(
      InsightRuleContributorKeysSchema,
      z
        .any()
        .meta({
          description:
            'One of the log entry field keywords that is used to define contributors for this rule.',
        }),
    ),
    ApproximateAggregateValue: z.intersection(
      InsightRuleUnboundDoubleSchema,
      z
        .any()
        .meta({
          description: 'An approximation of the aggregate value that comes from this contributor.',
        }),
    ),
    Datapoints: z.intersection(
      InsightRuleContributorDatapointsSchema,
      z
        .any()
        .meta({
          description:
            'An array of the data points where this contributor is present. Only the data points when this contributor appeared are included in the array.',
        }),
    ),
  })
  .meta({
    description:
      '<p>One of the unique contributors found by a Contributor Insights rule. If the rule contains multiple keys, then a unique contributor is a unique combination of values from all the keys in the rule.</p> <p>If the rule contains a single key, then each unique contributor is each unique value for this key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  })
  .meta({ ref: 'InsightRuleContributor' })

export type InsightRuleContributor = z.infer<typeof InsightRuleContributorSchema>

export const InsightRuleContributorsSchema = z
  .array(InsightRuleContributorSchema)
  .meta({ ref: 'InsightRuleContributors' })

export type InsightRuleContributors = z.infer<typeof InsightRuleContributorsSchema>

export const InsightRuleMetricDatapointSchema = z
  .object({
    Timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of the data point.' }),
    ),
    UniqueContributors: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of unique contributors who published data during this timestamp.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          }),
      )
      .exactOptional(),
    MaxContributorValue: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum value provided by one contributor during this timestamp. Each timestamp is evaluated separately, so the identity of the max contributor could be different for each timestamp.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          }),
      )
      .exactOptional(),
    SampleCount: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of occurrences that matched the rule during this data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          }),
      )
      .exactOptional(),
    Average: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The average value from all contributors during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          }),
      )
      .exactOptional(),
    Sum: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The sum of the values from all contributors during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          }),
      )
      .exactOptional(),
    Minimum: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum value from a single contributor during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          }),
      )
      .exactOptional(),
    Maximum: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum value from a single occurence from a single contributor during the time period represented by that data point.</p> <p>This statistic is returned only if you included it in the <code>Metrics</code> array in your request.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>One data point from the metric time series returned in a Contributor Insights rule report.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetInsightRuleReport.html">GetInsightRuleReport</a>.</p>',
  })
  .meta({ ref: 'InsightRuleMetricDatapoint' })

export type InsightRuleMetricDatapoint = z.infer<typeof InsightRuleMetricDatapointSchema>

export const InsightRuleMetricDatapointsSchema = z
  .array(InsightRuleMetricDatapointSchema)
  .meta({ ref: 'InsightRuleMetricDatapoints' })

export type InsightRuleMetricDatapoints = z.infer<typeof InsightRuleMetricDatapointsSchema>

export const GetInsightRuleReportOutputSchema = z
  .object({
    KeyLabels: z
      .intersection(
        InsightRuleContributorKeyLabelsSchema,
        z
          .any()
          .meta({
            description:
              'An array of the strings used as the keys for this rule. The keys are the dimensions used to classify contributors. If the rule contains more than one key, then each unique combination of values for the keys is counted as a unique contributor.',
          }),
      )
      .exactOptional(),
    AggregationStatistic: z
      .intersection(
        InsightRuleAggregationStatisticSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether this rule aggregates contributor data by COUNT or SUM.',
          }),
      )
      .exactOptional(),
    AggregateValue: z
      .intersection(
        InsightRuleUnboundDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The sum of the values from all individual contributors that match the rule.',
          }),
      )
      .exactOptional(),
    ApproximateUniqueCount: z
      .intersection(
        InsightRuleUnboundLongSchema,
        z
          .any()
          .meta({
            description:
              'An approximate count of the unique contributors found by this rule in this time period.',
          }),
      )
      .exactOptional(),
    Contributors: z
      .intersection(
        InsightRuleContributorsSchema,
        z
          .any()
          .meta({
            description:
              'An array of the unique contributors found by this rule in this time period. If the rule contains multiple keys, each combination of values for the keys counts as a unique contributor.',
          }),
      )
      .exactOptional(),
    MetricDatapoints: z
      .intersection(
        InsightRuleMetricDatapointsSchema,
        z
          .any()
          .meta({
            description:
              'A time series of metric data points that matches the time period in the rule request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetInsightRuleReportOutput' })

export type GetInsightRuleReportOutput = z.infer<typeof GetInsightRuleReportOutputSchema>

export const InsightRuleMetricNameSchema = z
  .string()
  .regex(/[\x20-\x7E]+/)
  .min(1)
  .max(32)
  .meta({ ref: 'InsightRuleMetricName' })

export type InsightRuleMetricName = z.infer<typeof InsightRuleMetricNameSchema>

export const TimestampsSchema = z.array(TimestampSchema).meta({ ref: 'Timestamps' })

export type Timestamps = z.infer<typeof TimestampsSchema>

export const DatapointValueSchema = z.number().meta({ ref: 'DatapointValue' })

export type DatapointValue = z.infer<typeof DatapointValueSchema>

export const DatapointValuesSchema = z.array(DatapointValueSchema).meta({ ref: 'DatapointValues' })

export type DatapointValues = z.infer<typeof DatapointValuesSchema>

export const StatusCodeSchema = z
  .enum(['Complete', 'InternalError', 'PartialData', 'Forbidden'])
  .meta({ ref: 'StatusCode' })

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const MessageDataCodeSchema = z.string().meta({ ref: 'MessageDataCode' })

export type MessageDataCode = z.infer<typeof MessageDataCodeSchema>

export const MessageDataValueSchema = z.string().meta({ ref: 'MessageDataValue' })

export type MessageDataValue = z.infer<typeof MessageDataValueSchema>

export const MessageDataSchema = z
  .object({
    Code: z
      .intersection(
        MessageDataCodeSchema,
        z.any().meta({ description: 'The error code or status code associated with the message.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(MessageDataValueSchema, z.any().meta({ description: 'The message text.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A message returned by the <code>GetMetricData</code>API, including a code and a description.</p> <p>If a cross-Region <code>GetMetricData</code> operation fails with a code of <code>Forbidden</code> and a value of <code>Authentication too complex to retrieve cross region data</code>, you can correct the problem by running the <code>GetMetricData</code> operation in the same Region where the metric data is.</p>',
  })
  .meta({ ref: 'MessageData' })

export type MessageData = z.infer<typeof MessageDataSchema>

export const MetricDataResultMessagesSchema = z
  .array(MessageDataSchema)
  .meta({ ref: 'MetricDataResultMessages' })

export type MetricDataResultMessages = z.infer<typeof MetricDataResultMessagesSchema>

export const MetricDataResultSchema = z
  .object({
    Id: z
      .intersection(
        MetricIdSchema,
        z.any().meta({ description: 'The short name you specified to represent this metric.' }),
      )
      .exactOptional(),
    Label: z
      .intersection(
        MetricLabelSchema,
        z.any().meta({ description: 'The human-readable label associated with the data.' }),
      )
      .exactOptional(),
    Timestamps: z
      .intersection(
        TimestampsSchema,
        z
          .any()
          .meta({
            description:
              'The timestamps for the data points, formatted in Unix timestamp format. The number of timestamps always matches the number of values and the value for Timestamps[x] is Values[x].',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        DatapointValuesSchema,
        z
          .any()
          .meta({
            description:
              'The data points for the metric corresponding to <code>Timestamps</code>. The number of values always matches the number of timestamps and the timestamp for Values[x] is Timestamps[x].',
          }),
      )
      .exactOptional(),
    StatusCode: z
      .intersection(
        StatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'The status of the returned data. <code>Complete</code> indicates that all data points in the requested time range were returned. <code>PartialData</code> means that an incomplete set of data points were returned. You can use the <code>NextToken</code> value that was returned and repeat your request to get more data points. <code>NextToken</code> is not returned if you are performing a math expression. <code>InternalError</code> indicates that an error occurred. Retry your request using <code>NextToken</code>, if present.',
          }),
      )
      .exactOptional(),
    Messages: z
      .intersection(
        MetricDataResultMessagesSchema,
        z
          .any()
          .meta({
            description: 'A list of messages with additional information about the data returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>GetMetricData</code> call returns an array of <code>MetricDataResult</code> structures. Each of these structures includes the data points for that metric, along with the timestamps of those data points and other identifying information.',
  })
  .meta({ ref: 'MetricDataResult' })

export type MetricDataResult = z.infer<typeof MetricDataResultSchema>

export const MetricDataResultsSchema = z
  .array(MetricDataResultSchema)
  .meta({ ref: 'MetricDataResults' })

export type MetricDataResults = z.infer<typeof MetricDataResultsSchema>

export const GetMetricDataOutputSchema = z
  .object({
    MetricDataResults: z
      .intersection(
        MetricDataResultsSchema,
        z
          .any()
          .meta({
            description:
              'The metrics that are returned, including the metric name, namespace, and dimensions.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'A token that marks the next batch of returned results.' }),
      )
      .exactOptional(),
    Messages: z
      .intersection(
        MetricDataResultMessagesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains a message about this <code>GetMetricData</code> operation, if the operation results in such a message. An example of a message that might be returned is <code>Maximum number of allowed metrics exceeded</code>. If there is a message, as much of the operation as possible is still executed.</p> <p>A message appears here only if it is related to the global <code>GetMetricData</code> operation. Any message about a specific metric returned by the operation appears in the <code>MetricDataResult</code> object returned for that metric.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricDataOutput' })

export type GetMetricDataOutput = z.infer<typeof GetMetricDataOutputSchema>

export const GetMetricDataLabelTimezoneSchema = z
  .string()
  .meta({ ref: 'GetMetricDataLabelTimezone' })

export type GetMetricDataLabelTimezone = z.infer<typeof GetMetricDataLabelTimezoneSchema>

export const DatapointValueMapSchema = z
  .record(z.string(), DatapointValueSchema)
  .meta({ ref: 'DatapointValueMap' })

export type DatapointValueMap = z.infer<typeof DatapointValueMapSchema>

export const DatapointSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time stamp used for the data point.' }),
      )
      .exactOptional(),
    SampleCount: z
      .intersection(
        DatapointValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of metric values that contributed to the aggregate value of this data point.',
          }),
      )
      .exactOptional(),
    Average: z
      .intersection(
        DatapointValueSchema,
        z
          .any()
          .meta({
            description: 'The average of the metric values that correspond to the data point.',
          }),
      )
      .exactOptional(),
    Sum: z
      .intersection(
        DatapointValueSchema,
        z.any().meta({ description: 'The sum of the metric values for the data point.' }),
      )
      .exactOptional(),
    Minimum: z
      .intersection(
        DatapointValueSchema,
        z.any().meta({ description: 'The minimum metric value for the data point.' }),
      )
      .exactOptional(),
    Maximum: z
      .intersection(
        DatapointValueSchema,
        z.any().meta({ description: 'The maximum metric value for the data point.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        StandardUnitSchema,
        z.any().meta({ description: 'The standard unit for the data point.' }),
      )
      .exactOptional(),
    ExtendedStatistics: z
      .intersection(
        DatapointValueMapSchema,
        z.any().meta({ description: 'The percentile statistic for the data point.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Encapsulates the statistical data that CloudWatch computes from metric data.',
  })
  .meta({ ref: 'Datapoint' })

export type Datapoint = z.infer<typeof DatapointSchema>

export const DatapointsSchema = z.array(DatapointSchema).meta({ ref: 'Datapoints' })

export type Datapoints = z.infer<typeof DatapointsSchema>

export const GetMetricStatisticsOutputSchema = z
  .object({
    Label: z
      .intersection(
        MetricLabelSchema,
        z.any().meta({ description: 'A label for the specified metric.' }),
      )
      .exactOptional(),
    Datapoints: z
      .intersection(
        DatapointsSchema,
        z.any().meta({ description: 'The data points for the specified metric.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricStatisticsOutput' })

export type GetMetricStatisticsOutput = z.infer<typeof GetMetricStatisticsOutputSchema>

export const AmazonResourceNameSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'AmazonResourceName' })

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const MetricStreamNameSchema = z.string().min(1).max(255).meta({ ref: 'MetricStreamName' })

export type MetricStreamName = z.infer<typeof MetricStreamNameSchema>

export const MetricStreamFilterMetricNamesSchema = z
  .array(MetricNameSchema)
  .meta({ ref: 'MetricStreamFilterMetricNames' })

export type MetricStreamFilterMetricNames = z.infer<typeof MetricStreamFilterMetricNamesSchema>

export const MetricStreamFilterSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the metric namespace for this filter.</p> <p>The namespace can contain only ASCII printable characters (ASCII range 32 through 126). It must contain at least one non-whitespace character.</p>',
          }),
      )
      .exactOptional(),
    MetricNames: z
      .intersection(
        MetricStreamFilterMetricNamesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The names of the metrics to either include or exclude from the metric stream. </p> <p>If you omit this parameter, all metrics in the namespace are included or excluded, depending on whether this filter is specified as an exclude filter or an include filter.</p> <p>Each metric name can contain only ASCII printable characters (ASCII range 32 through 126). Each metric name must contain at least one non-whitespace character.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>This structure contains a metric namespace and optionally, a list of metric names, to either include in a metric stream or exclude from a metric stream.</p> <p>A metric stream's filters can include up to 1000 total names. This limit applies to the sum of namespace names and metric names in the filters. For example, this could include 10 metric namespace filters with 99 metrics each, or 20 namespace filters with 49 metrics specified in each filter.</p>",
  })
  .meta({ ref: 'MetricStreamFilter' })

export type MetricStreamFilter = z.infer<typeof MetricStreamFilterSchema>

export const MetricStreamFiltersSchema = z
  .array(MetricStreamFilterSchema)
  .meta({ ref: 'MetricStreamFilters' })

export type MetricStreamFilters = z.infer<typeof MetricStreamFiltersSchema>

export const MetricStreamStateSchema = z.string().meta({ ref: 'MetricStreamState' })

export type MetricStreamState = z.infer<typeof MetricStreamStateSchema>

export const MetricStreamOutputFormatSchema = z
  .enum(['json', 'opentelemetry0.7'])
  .meta({ ref: 'MetricStreamOutputFormat' })

export type MetricStreamOutputFormat = z.infer<typeof MetricStreamOutputFormatSchema>

export const MetricStreamStatisticsMetricSchema = z
  .object({
    Namespace: z.intersection(
      NamespaceSchema,
      z.any().meta({ description: 'The namespace of the metric.' }),
    ),
    MetricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the metric.' }),
    ),
  })
  .meta({
    description:
      'This object contains the information for one metric that is to be streamed with additional statistics.',
  })
  .meta({ ref: 'MetricStreamStatisticsMetric' })

export type MetricStreamStatisticsMetric = z.infer<typeof MetricStreamStatisticsMetricSchema>

export const MetricStreamStatisticsIncludeMetricsSchema = z
  .array(MetricStreamStatisticsMetricSchema)
  .meta({ ref: 'MetricStreamStatisticsIncludeMetrics' })

export type MetricStreamStatisticsIncludeMetrics = z.infer<
  typeof MetricStreamStatisticsIncludeMetricsSchema
>

export const MetricStreamStatisticSchema = z.string().meta({ ref: 'MetricStreamStatistic' })

export type MetricStreamStatistic = z.infer<typeof MetricStreamStatisticSchema>

export const MetricStreamStatisticsAdditionalStatisticsSchema = z
  .array(MetricStreamStatisticSchema)
  .meta({ ref: 'MetricStreamStatisticsAdditionalStatistics' })

export type MetricStreamStatisticsAdditionalStatistics = z.infer<
  typeof MetricStreamStatisticsAdditionalStatisticsSchema
>

export const MetricStreamStatisticsConfigurationSchema = z
  .object({
    IncludeMetrics: z.intersection(
      MetricStreamStatisticsIncludeMetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of metric name and namespace pairs that stream the additional statistics listed in the value of the <code>AdditionalStatistics</code> parameter. There can be as many as 100 pairs in the array.</p> <p>All metrics that match the combination of metric name and namespace will be streamed with the additional statistics, no matter their dimensions.</p>',
        }),
    ),
    AdditionalStatistics: z.intersection(
      MetricStreamStatisticsAdditionalStatisticsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of additional statistics that are to be streamed for the metrics listed in the <code>IncludeMetrics</code> array in this structure. This list can include as many as 20 statistics.</p> <p>If the <code>OutputFormat</code> for the stream is <code>opentelemetry0.7</code>, the only valid values are <code>p<i>??</i> </code> percentile statistics such as <code>p90</code>, <code>p99</code> and so on.</p> <p>If the <code>OutputFormat</code> for the stream is <code>json</code>, the valid values include the abbreviations for all of the statistics listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. For example, this includes <code>tm98, </code> <code>wm90</code>, <code>PR(:300)</code>, and so on.</p>',
        }),
    ),
  })
  .meta({
    description:
      'By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. This structure contains information for one metric that includes additional statistics in the stream. For more information about statistics, see CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>.',
  })
  .meta({ ref: 'MetricStreamStatisticsConfiguration' })

export type MetricStreamStatisticsConfiguration = z.infer<
  typeof MetricStreamStatisticsConfigurationSchema
>

export const MetricStreamStatisticsConfigurationsSchema = z
  .array(MetricStreamStatisticsConfigurationSchema)
  .meta({ ref: 'MetricStreamStatisticsConfigurations' })

export type MetricStreamStatisticsConfigurations = z.infer<
  typeof MetricStreamStatisticsConfigurationsSchema
>

export const IncludeLinkedAccountsMetricsSchema = z
  .boolean()
  .meta({ ref: 'IncludeLinkedAccountsMetrics' })

export type IncludeLinkedAccountsMetrics = z.infer<typeof IncludeLinkedAccountsMetricsSchema>

export const GetMetricStreamOutputSchema = z
  .object({
    Arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the metric stream.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MetricStreamNameSchema,
        z.any().meta({ description: 'The name of the metric stream.' }),
      )
      .exactOptional(),
    IncludeFilters: z
      .intersection(
        MetricStreamFiltersSchema,
        z
          .any()
          .meta({
            description:
              'If this array of metric namespaces is present, then these namespaces are the only metric namespaces that are streamed by this metric stream.',
          }),
      )
      .exactOptional(),
    ExcludeFilters: z
      .intersection(
        MetricStreamFiltersSchema,
        z
          .any()
          .meta({
            description:
              'If this array of metric namespaces is present, then these namespaces are the only metric namespaces that are not streamed by this metric stream. In this case, all other metric namespaces in the account are streamed by this metric stream.',
          }),
      )
      .exactOptional(),
    FirehoseArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon Kinesis Data Firehose delivery stream that is used by this metric stream.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({ description: 'The ARN of the IAM role that is used by this metric stream.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MetricStreamStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the metric stream. The possible values are <code>running</code> and <code>stopped</code>.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the metric stream was created.' }),
      )
      .exactOptional(),
    LastUpdateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: "The date of the most recent update to the metric stream's configuration.",
          }),
      )
      .exactOptional(),
    OutputFormat: z
      .intersection(
        MetricStreamOutputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The output format for the stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>. For more information about metric stream output formats, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams-formats.html">Metric streams output formats</a>.',
          }),
      )
      .exactOptional(),
    StatisticsConfigurations: z
      .intersection(
        MetricStreamStatisticsConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Each entry in this array displays information about one or more metrics that include additional statistics in the metric stream. For more information about the additional statistics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. ',
          }),
      )
      .exactOptional(),
    IncludeLinkedAccountsMetrics: z
      .intersection(
        IncludeLinkedAccountsMetricsSchema,
        z
          .any()
          .meta({
            description:
              'If this is <code>true</code> and this metric stream is in a monitoring account, then the stream includes metrics from source accounts that the monitoring account is linked to.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricStreamOutput' })

export type GetMetricStreamOutput = z.infer<typeof GetMetricStreamOutputSchema>

export const MetricWidgetImageSchema = z.string().meta({ ref: 'MetricWidgetImage' })

export type MetricWidgetImage = z.infer<typeof MetricWidgetImageSchema>

export const GetMetricWidgetImageOutputSchema = z
  .object({
    MetricWidgetImage: z
      .intersection(
        MetricWidgetImageSchema,
        z
          .any()
          .meta({
            description:
              'The image of the graph, in the output format specified. The output is base64-encoded.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricWidgetImageOutput' })

export type GetMetricWidgetImageOutput = z.infer<typeof GetMetricWidgetImageOutputSchema>

export const LastModifiedSchema = z.iso.datetime({ offset: true }).meta({ ref: 'LastModified' })

export type LastModified = z.infer<typeof LastModifiedSchema>

export const SizeSchema = z.int().meta({ ref: 'Size' })

export type Size = z.infer<typeof SizeSchema>

export const DashboardEntrySchema = z
  .object({
    DashboardName: z
      .intersection(
        DashboardNameSchema,
        z.any().meta({ description: 'The name of the dashboard.' }),
      )
      .exactOptional(),
    DashboardArn: z
      .intersection(
        DashboardArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp of when the dashboard was last modified, either by an API call or through the console. This number is expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeSchema,
        z.any().meta({ description: 'The size of the dashboard, in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a specific dashboard.' })
  .meta({ ref: 'DashboardEntry' })

export type DashboardEntry = z.infer<typeof DashboardEntrySchema>

export const DashboardEntriesSchema = z
  .array(DashboardEntrySchema)
  .meta({ ref: 'DashboardEntries' })

export type DashboardEntries = z.infer<typeof DashboardEntriesSchema>

export const ListDashboardsOutputSchema = z
  .object({
    DashboardEntries: z
      .intersection(
        DashboardEntriesSchema,
        z.any().meta({ description: 'The list of matching dashboards.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description: 'The token that marks the start of the next batch of returned results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDashboardsOutput' })

export type ListDashboardsOutput = z.infer<typeof ListDashboardsOutputSchema>

export const TemplateNameSchema = z
  .string()
  .regex(/[0-9A-Za-z][\-\.\_0-9A-Za-z]{0,126}[0-9A-Za-z]/)
  .min(1)
  .max(128)
  .meta({ ref: 'TemplateName' })

export type TemplateName = z.infer<typeof TemplateNameSchema>

export const ManagedRuleStateSchema = z
  .object({
    RuleName: z.intersection(
      InsightRuleNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the Contributor Insights rule that contains data for the specified Amazon Web Services resource. ',
        }),
    ),
    State: z.intersection(
      InsightRuleStateSchema,
      z.any().meta({ description: ' Indicates whether the rule is enabled or disabled. ' }),
    ),
  })
  .meta({ description: ' The status of a managed Contributor Insights rule. ' })
  .meta({ ref: 'ManagedRuleState' })

export type ManagedRuleState = z.infer<typeof ManagedRuleStateSchema>

export const ManagedRuleDescriptionSchema = z
  .object({
    TemplateName: z
      .intersection(
        TemplateNameSchema,
        z
          .any()
          .meta({
            description:
              ' The template name for the managed rule. Used to enable managed rules using <code>PutManagedInsightRules</code>. ',
          }),
      )
      .exactOptional(),
    ResourceARN: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              ' If a managed rule is enabled, this is the ARN for the related Amazon Web Services resource. ',
          }),
      )
      .exactOptional(),
    RuleState: z
      .intersection(
        ManagedRuleStateSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the state of a managed rule. If present, it contains information about the Contributor Insights rule that contains information about the related Amazon Web Services resource. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains information about managed Contributor Insights rules, as returned by <code>ListManagedInsightRules</code>. ',
  })
  .meta({ ref: 'ManagedRuleDescription' })

export type ManagedRuleDescription = z.infer<typeof ManagedRuleDescriptionSchema>

export const ManagedRuleDescriptionsSchema = z
  .array(ManagedRuleDescriptionSchema)
  .meta({ ref: 'ManagedRuleDescriptions' })

export type ManagedRuleDescriptions = z.infer<typeof ManagedRuleDescriptionsSchema>

export const ListManagedInsightRulesOutputSchema = z
  .object({
    ManagedRules: z
      .intersection(
        ManagedRuleDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              ' The managed rules that are available for the specified Amazon Web Services resource. ',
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
              ' Include this value to get the next set of rules if the value was returned by the previous operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListManagedInsightRulesOutput' })

export type ListManagedInsightRulesOutput = z.infer<typeof ListManagedInsightRulesOutputSchema>

export const MetricStreamEntrySchema = z
  .object({
    Arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the metric stream.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the metric stream was originally created.' }),
      )
      .exactOptional(),
    LastUpdateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the configuration of this metric stream was most recently updated.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MetricStreamNameSchema,
        z.any().meta({ description: 'The name of the metric stream.' }),
      )
      .exactOptional(),
    FirehoseArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Kinesis Firehose devlivery stream that is used for this metric stream.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MetricStreamStateSchema,
        z
          .any()
          .meta({
            description:
              'The current state of this stream. Valid values are <code>running</code> and <code>stopped</code>.',
          }),
      )
      .exactOptional(),
    OutputFormat: z
      .intersection(
        MetricStreamOutputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The output format of this metric stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'This structure contains the configuration information about one metric stream.',
  })
  .meta({ ref: 'MetricStreamEntry' })

export type MetricStreamEntry = z.infer<typeof MetricStreamEntrySchema>

export const MetricStreamEntriesSchema = z
  .array(MetricStreamEntrySchema)
  .meta({ ref: 'MetricStreamEntries' })

export type MetricStreamEntries = z.infer<typeof MetricStreamEntriesSchema>

export const ListMetricStreamsOutputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that marks the start of the next batch of returned results. You can use this token in a subsequent operation to get the next batch of results.',
          }),
      )
      .exactOptional(),
    Entries: z
      .intersection(
        MetricStreamEntriesSchema,
        z.any().meta({ description: 'The array of metric stream information.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMetricStreamsOutput' })

export type ListMetricStreamsOutput = z.infer<typeof ListMetricStreamsOutputSchema>

export const MetricsSchema = z.array(MetricSchema).meta({ ref: 'Metrics' })

export type Metrics = z.infer<typeof MetricsSchema>

export const OwningAccountsSchema = z.array(AccountIdSchema).meta({ ref: 'OwningAccounts' })

export type OwningAccounts = z.infer<typeof OwningAccountsSchema>

export const ListMetricsOutputSchema = z
  .object({
    Metrics: z
      .intersection(
        MetricsSchema,
        z.any().meta({ description: 'The metrics that match your request. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description: 'The token that marks the start of the next batch of returned results. ',
          }),
      )
      .exactOptional(),
    OwningAccounts: z
      .intersection(
        OwningAccountsSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you are using this operation in a monitoring account, this array contains the account IDs of the source accounts where the metrics in the returned data are from.</p> <p>This field is a 1:1 mapping between each metric that is returned and the ID of the owning account.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMetricsOutput' })

export type ListMetricsOutput = z.infer<typeof ListMetricsOutputSchema>

export const DimensionFilterSchema = z
  .object({
    Name: z.intersection(
      DimensionNameSchema,
      z.any().meta({ description: 'The dimension name to be matched.' }),
    ),
    Value: z
      .intersection(
        DimensionValueSchema,
        z.any().meta({ description: 'The value of the dimension to be matched.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents filters for a dimension.' })
  .meta({ ref: 'DimensionFilter' })

export type DimensionFilter = z.infer<typeof DimensionFilterSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A string that you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The value for the specified tag key.' }),
    ),
  })
  .meta({ description: 'A key-value pair associated with a CloudWatch resource.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceOutputSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The list of tag keys and values associated with the resource you specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const PutAnomalyDetectorOutputSchema = z.object({}).meta({ ref: 'PutAnomalyDetectorOutput' })

export type PutAnomalyDetectorOutput = z.infer<typeof PutAnomalyDetectorOutputSchema>

export const LimitExceededFaultSchema = z.any().meta({ ref: 'LimitExceededFault' })

export type LimitExceededFault = z.infer<typeof LimitExceededFaultSchema>

export const DataPathSchema = z.string().meta({ ref: 'DataPath' })

export type DataPath = z.infer<typeof DataPathSchema>

export const MessageSchema = z.string().meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const DashboardValidationMessageSchema = z
  .object({
    DataPath: z
      .intersection(
        DataPathSchema,
        z.any().meta({ description: 'The data path related to the message.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'A message describing the error or warning.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An error or warning for the operation.' })
  .meta({ ref: 'DashboardValidationMessage' })

export type DashboardValidationMessage = z.infer<typeof DashboardValidationMessageSchema>

export const DashboardValidationMessagesSchema = z
  .array(DashboardValidationMessageSchema)
  .meta({ ref: 'DashboardValidationMessages' })

export type DashboardValidationMessages = z.infer<typeof DashboardValidationMessagesSchema>

export const PutDashboardOutputSchema = z
  .object({
    DashboardValidationMessages: z
      .intersection(
        DashboardValidationMessagesSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the input for <code>PutDashboard</code> was correct and the dashboard was successfully created or modified, this result is empty.</p> <p>If this result includes only warning messages, then the input was valid enough for the dashboard to be created or modified, but some elements of the dashboard might not render.</p> <p>If this result includes error messages, the input was not valid and the operation failed.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutDashboardOutput' })

export type PutDashboardOutput = z.infer<typeof PutDashboardOutputSchema>

export const DashboardInvalidInputErrorSchema = z.any().meta({ ref: 'DashboardInvalidInputError' })

export type DashboardInvalidInputError = z.infer<typeof DashboardInvalidInputErrorSchema>

export const PutInsightRuleOutputSchema = z.object({}).meta({ ref: 'PutInsightRuleOutput' })

export type PutInsightRuleOutput = z.infer<typeof PutInsightRuleOutputSchema>

export const PutManagedInsightRulesOutputSchema = z
  .object({
    Failures: z
      .intersection(
        BatchFailuresSchema,
        z.any().meta({ description: ' An array that lists the rules that could not be enabled. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutManagedInsightRulesOutput' })

export type PutManagedInsightRulesOutput = z.infer<typeof PutManagedInsightRulesOutputSchema>

export const ManagedRuleSchema = z
  .object({
    TemplateName: z.intersection(
      TemplateNameSchema,
      z
        .any()
        .meta({
          description:
            ' The template name for the managed Contributor Insights rule, as returned by <code>ListManagedInsightRules</code>. ',
        }),
    ),
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of key-value pairs that you can associate with a managed Contributor Insights rule. You can associate as many as 50 tags with a rule. Tags can help you organize and categorize your resources. You also can use them to scope user permissions by granting a user permission to access or change only the resources that have certain tag values. To associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission. If you are using this operation to update an existing Contributor Insights rule, any tags that you specify in this parameter are ignored. To change the tags of an existing rule, use <code>TagResource</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " Contains the information that's required to enable a managed Contributor Insights rule for an Amazon Web Services resource. ",
  })
  .meta({ ref: 'ManagedRule' })

export type ManagedRule = z.infer<typeof ManagedRuleSchema>

export const StatisticSetSchema = z
  .object({
    SampleCount: z.intersection(
      DatapointValueSchema,
      z.any().meta({ description: 'The number of samples used for the statistic set.' }),
    ),
    Sum: z.intersection(
      DatapointValueSchema,
      z.any().meta({ description: 'The sum of values for the sample set.' }),
    ),
    Minimum: z.intersection(
      DatapointValueSchema,
      z.any().meta({ description: 'The minimum value of the sample set.' }),
    ),
    Maximum: z.intersection(
      DatapointValueSchema,
      z.any().meta({ description: 'The maximum value of the sample set.' }),
    ),
  })
  .meta({ description: 'Represents a set of statistics that describes a specific metric. ' })
  .meta({ ref: 'StatisticSet' })

export type StatisticSet = z.infer<typeof StatisticSetSchema>

export const ValuesSchema = z.array(DatapointValueSchema).meta({ ref: 'Values' })

export type Values = z.infer<typeof ValuesSchema>

export const CountsSchema = z.array(DatapointValueSchema).meta({ ref: 'Counts' })

export type Counts = z.infer<typeof CountsSchema>

export const StorageResolutionSchema = z.int().min(1).meta({ ref: 'StorageResolution' })

export type StorageResolution = z.infer<typeof StorageResolutionSchema>

export const MetricDatumSchema = z
  .object({
    MetricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the metric.' }),
    ),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z.any().meta({ description: 'The dimensions associated with the metric. ' }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the metric data was received, expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        DatapointValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value for the metric.</p> <p>Although the parameter accepts numbers of type Double, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
          }),
      )
      .exactOptional(),
    StatisticValues: z
      .intersection(
        StatisticSetSchema,
        z.any().meta({ description: 'The statistical values for the metric.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Array of numbers representing the values for the metric during the period. Each unique value is listed just once in this array, and the corresponding number in the <code>Counts</code> array specifies the number of times that value occurred during the period. You can include up to 150 unique values in each <code>PutMetricData</code> action that specifies a <code>Values</code> array.</p> <p>Although the <code>Values</code> array accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
          }),
      )
      .exactOptional(),
    Counts: z
      .intersection(
        CountsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Array of numbers that is used along with the <code>Values</code> array. Each number in the <code>Count</code> array is the number of times the corresponding value in the <code>Values</code> array occurred during the period. </p> <p>If you omit the <code>Counts</code> array, the default of 1 is used as the value for each count. If you include a <code>Counts</code> array, it must include the same amount of values as the <code>Values</code> array.</p>',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        StandardUnitSchema,
        z
          .any()
          .meta({
            description:
              '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, this displays the unit that is used for the metric.</p>',
          }),
      )
      .exactOptional(),
    StorageResolution: z
      .intersection(
        StorageResolutionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Valid values are 1 and 60. Setting this to 1 specifies this metric as a high-resolution metric, so that CloudWatch stores the metric with sub-minute resolution down to one second. Setting this to 60 specifies this metric as a regular-resolution metric, which CloudWatch stores at 1-minute resolution. Currently, high resolution is available only for custom metrics. For more information about high-resolution metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>This field is optional, if you do not specify it the default of 60 is used.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates the information sent to either create a metric or add new values to be aggregated into an existing metric.',
  })
  .meta({ ref: 'MetricDatum' })

export type MetricDatum = z.infer<typeof MetricDatumSchema>

export const PutMetricStreamOutputSchema = z
  .object({
    Arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the metric stream.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutMetricStreamOutput' })

export type PutMetricStreamOutput = z.infer<typeof PutMetricStreamOutputSchema>

export const ConcurrentModificationExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentModificationException' })

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const InvalidFormatFaultSchema = z.any().meta({ ref: 'InvalidFormatFault' })

export type InvalidFormatFault = z.infer<typeof InvalidFormatFaultSchema>

export const StartMetricStreamsOutputSchema = z.object({}).meta({ ref: 'StartMetricStreamsOutput' })

export type StartMetricStreamsOutput = z.infer<typeof StartMetricStreamsOutputSchema>

export const StopMetricStreamsOutputSchema = z.object({}).meta({ ref: 'StopMetricStreamsOutput' })

export type StopMetricStreamsOutput = z.infer<typeof StopMetricStreamsOutputSchema>

export const TagResourceOutputSchema = z.object({}).meta({ ref: 'TagResourceOutput' })

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = z.object({}).meta({ ref: 'UntagResourceOutput' })

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const ActionPrefixSchema = z.string().min(1).max(1024).meta({ ref: 'ActionPrefix' })

export type ActionPrefix = z.infer<typeof ActionPrefixSchema>

export const AlarmNamePrefixSchema = z.string().min(1).max(255).meta({ ref: 'AlarmNamePrefix' })

export type AlarmNamePrefix = z.infer<typeof AlarmNamePrefixSchema>

export const AlarmNamesSchema = z.array(AlarmNameSchema).max(100).meta({ ref: 'AlarmNames' })

export type AlarmNames = z.infer<typeof AlarmNamesSchema>

export const AlarmTypesSchema = z.array(AlarmTypeSchema).meta({ ref: 'AlarmTypes' })

export type AlarmTypes = z.infer<typeof AlarmTypesSchema>

export const AnomalyDetectorTypesSchema = z
  .array(AnomalyDetectorTypeSchema)
  .max(2)
  .meta({ ref: 'AnomalyDetectorTypes' })

export type AnomalyDetectorTypes = z.infer<typeof AnomalyDetectorTypesSchema>

export const DashboardNamePrefixSchema = z.string().meta({ ref: 'DashboardNamePrefix' })

export type DashboardNamePrefix = z.infer<typeof DashboardNamePrefixSchema>

export const DashboardNamesSchema = z.array(DashboardNameSchema).meta({ ref: 'DashboardNames' })

export type DashboardNames = z.infer<typeof DashboardNamesSchema>

export const DeleteAlarmsInputSchema = z
  .object({
    AlarmNames: z.intersection(
      AlarmNamesSchema,
      z
        .any()
        .meta({
          description: 'The alarms to be deleted. Do not enclose the alarm names in quote marks.',
        }),
    ),
  })
  .meta({ ref: 'DeleteAlarmsInput' })

export type DeleteAlarmsInput = z.infer<typeof DeleteAlarmsInputSchema>

export const DeleteAnomalyDetectorInputSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The namespace associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'The metric name associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              'The metric dimensions associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Stat: z
      .intersection(
        AnomalyDetectorMetricStatSchema,
        z
          .any()
          .meta({
            description:
              'The statistic associated with the anomaly detection model to delete.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    SingleMetricAnomalyDetector: z
      .intersection(
        SingleMetricAnomalyDetectorSchema,
        z
          .any()
          .meta({
            description:
              '<p>A single metric anomaly detector to be deleted.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMathAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the <code>SingleMetricAnomalyDetector</code> property.</p>',
          }),
      )
      .exactOptional(),
    MetricMathAnomalyDetector: z
      .intersection(
        MetricMathAnomalyDetectorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The metric math anomaly detector to be deleted.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the <code>MetricMathAnomalyDetector</code> property.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteAnomalyDetectorInput' })

export type DeleteAnomalyDetectorInput = z.infer<typeof DeleteAnomalyDetectorInputSchema>

export const DeleteDashboardsInputSchema = z
  .object({
    DashboardNames: z.intersection(
      DashboardNamesSchema,
      z.any().meta({ description: 'The dashboards to be deleted. This parameter is required.' }),
    ),
  })
  .meta({ ref: 'DeleteDashboardsInput' })

export type DeleteDashboardsInput = z.infer<typeof DeleteDashboardsInputSchema>

export const InsightRuleNamesSchema = z
  .array(InsightRuleNameSchema)
  .meta({ ref: 'InsightRuleNames' })

export type InsightRuleNames = z.infer<typeof InsightRuleNamesSchema>

export const DeleteInsightRulesInputSchema = z
  .object({
    RuleNames: z.intersection(
      InsightRuleNamesSchema,
      z
        .any()
        .meta({
          description:
            'An array of the rule names to delete. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
        }),
    ),
  })
  .meta({ ref: 'DeleteInsightRulesInput' })

export type DeleteInsightRulesInput = z.infer<typeof DeleteInsightRulesInputSchema>

export const DeleteMetricStreamInputSchema = z
  .object({
    Name: z.intersection(
      MetricStreamNameSchema,
      z.any().meta({ description: 'The name of the metric stream to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteMetricStreamInput' })

export type DeleteMetricStreamInput = z.infer<typeof DeleteMetricStreamInputSchema>

export const MaxRecordsSchema = z.int().min(1).max(100).meta({ ref: 'MaxRecords' })

export type MaxRecords = z.infer<typeof MaxRecordsSchema>

export const ScanBySchema = z
  .enum(['TimestampDescending', 'TimestampAscending'])
  .meta({ ref: 'ScanBy' })

export type ScanBy = z.infer<typeof ScanBySchema>

export const DescribeAlarmHistoryInputSchema = z
  .object({
    AlarmName: z
      .intersection(AlarmNameSchema, z.any().meta({ description: 'The name of the alarm.' }))
      .exactOptional(),
    AlarmTypes: z
      .intersection(
        AlarmTypesSchema,
        z
          .any()
          .meta({
            description:
              'Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.',
          }),
      )
      .exactOptional(),
    HistoryItemType: z
      .intersection(
        HistoryItemTypeSchema,
        z.any().meta({ description: 'The type of alarm histories to retrieve.' }),
      )
      .exactOptional(),
    StartDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The starting date to retrieve alarm history.' }),
      )
      .exactOptional(),
    EndDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The ending date to retrieve alarm history.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        MaxRecordsSchema,
        z.any().meta({ description: 'The maximum number of alarm history records to retrieve.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token returned by a previous call to indicate that there is more data available.',
          }),
      )
      .exactOptional(),
    ScanBy: z
      .intersection(
        ScanBySchema,
        z
          .any()
          .meta({
            description:
              'Specified whether to return the newest or oldest alarm history first. Specify <code>TimestampDescending</code> to have the newest event history returned first, and specify <code>TimestampAscending</code> to have the oldest history returned first.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmHistoryInput' })

export type DescribeAlarmHistoryInput = z.infer<typeof DescribeAlarmHistoryInputSchema>

export const DescribeAlarmsForMetricInputSchema = z
  .object({
    MetricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the metric.' }),
    ),
    Namespace: z.intersection(
      NamespaceSchema,
      z.any().meta({ description: 'The namespace of the metric.' }),
    ),
    Statistic: z
      .intersection(
        StatisticSchema,
        z
          .any()
          .meta({
            description:
              'The statistic for the metric, other than percentiles. For percentile statistics, use <code>ExtendedStatistics</code>.',
          }),
      )
      .exactOptional(),
    ExtendedStatistic: z
      .intersection(
        ExtendedStatisticSchema,
        z
          .any()
          .meta({
            description:
              'The percentile statistic for the metric. Specify a value between p0.0 and p100.',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              'The dimensions associated with the metric. If the metric has any associated dimensions, you must specify them in order for the call to succeed.',
          }),
      )
      .exactOptional(),
    Period: z
      .intersection(
        PeriodSchema,
        z
          .any()
          .meta({ description: 'The period, in seconds, over which the statistic is applied.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(StandardUnitSchema, z.any().meta({ description: 'The unit for the metric.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmsForMetricInput' })

export type DescribeAlarmsForMetricInput = z.infer<typeof DescribeAlarmsForMetricInputSchema>

export const DescribeAlarmsInputSchema = z
  .object({
    AlarmNames: z
      .intersection(
        AlarmNamesSchema,
        z.any().meta({ description: 'The names of the alarms to retrieve information about.' }),
      )
      .exactOptional(),
    AlarmNamePrefix: z
      .intersection(
        AlarmNamePrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>An alarm name prefix. If you specify this parameter, you receive information about all alarms that have names that start with this prefix.</p> <p>If this parameter is specified, you cannot specify <code>AlarmNames</code>.</p>',
          }),
      )
      .exactOptional(),
    AlarmTypes: z
      .intersection(
        AlarmTypesSchema,
        z
          .any()
          .meta({
            description:
              'Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.',
          }),
      )
      .exactOptional(),
    ChildrenOfAlarmName: z
      .intersection(
        AlarmNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you use this parameter and specify the name of a composite alarm, the operation returns information about the "children" alarms of the alarm you specify. These are the metric alarms and composite alarms referenced in the <code>AlarmRule</code> field of the composite alarm that you specify in <code>ChildrenOfAlarmName</code>. Information about the composite alarm that you name in <code>ChildrenOfAlarmName</code> is not returned.</p> <p>If you specify <code>ChildrenOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the <code>Alarm Name</code>, <code>ARN</code>, <code>StateValue</code> (OK/ALARM/INSUFFICIENT_DATA), and <code>StateUpdatedTimestamp</code> information are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>',
          }),
      )
      .exactOptional(),
    ParentsOfAlarmName: z
      .intersection(
        AlarmNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you use this parameter and specify the name of a metric or composite alarm, the operation returns information about the "parent" alarms of the alarm you specify. These are the composite alarms that have <code>AlarmRule</code> parameters that reference the alarm named in <code>ParentsOfAlarmName</code>. Information about the alarm that you specify in <code>ParentsOfAlarmName</code> is not returned.</p> <p>If you specify <code>ParentsOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the Alarm Name and ARN are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>',
          }),
      )
      .exactOptional(),
    StateValue: z
      .intersection(
        StateValueSchema,
        z
          .any()
          .meta({
            description:
              'Specify this parameter to receive information only about alarms that are currently in the state that you specify.',
          }),
      )
      .exactOptional(),
    ActionPrefix: z
      .intersection(
        ActionPrefixSchema,
        z
          .any()
          .meta({
            description:
              'Use this parameter to filter the results of the operation to only those alarms that use a certain alarm action. For example, you could specify the ARN of an SNS topic to find all alarms that send notifications to that topic.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        MaxRecordsSchema,
        z.any().meta({ description: 'The maximum number of alarm descriptions to retrieve.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token returned by a previous call to indicate that there is more data available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmsInput' })

export type DescribeAlarmsInput = z.infer<typeof DescribeAlarmsInputSchema>

export const MaxReturnedResultsCountSchema = z.int().min(1).meta({ ref: 'MaxReturnedResultsCount' })

export type MaxReturnedResultsCount = z.infer<typeof MaxReturnedResultsCountSchema>

export const DescribeAnomalyDetectorsInputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Use the token returned by the previous operation to request the next page of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxReturnedResultsCountSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of results to return in one operation. The maximum value that you can specify is 100.</p> <p>To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. </p>',
          }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'Limits the results to only the anomaly detection models that are associated with the specified namespace.',
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              "Limits the results to only the anomaly detection models that are associated with the specified metric name. If there are multiple metrics with this name in different namespaces that have anomaly detection models, they're all returned.",
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              "Limits the results to only the anomaly detection models that are associated with the specified metric dimensions. If there are multiple metrics that have these dimensions and have anomaly detection models associated, they're all returned.",
          }),
      )
      .exactOptional(),
    AnomalyDetectorTypes: z
      .intersection(
        AnomalyDetectorTypesSchema,
        z
          .any()
          .meta({
            description:
              'The anomaly detector types to request when using <code>DescribeAnomalyDetectorsInput</code>. If empty, defaults to <code>SINGLE_METRIC</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAnomalyDetectorsInput' })

export type DescribeAnomalyDetectorsInput = z.infer<typeof DescribeAnomalyDetectorsInputSchema>

export const InsightRuleMaxResultsSchema = z
  .int()
  .min(1)
  .max(500)
  .meta({ ref: 'InsightRuleMaxResults' })

export type InsightRuleMaxResults = z.infer<typeof InsightRuleMaxResultsSchema>

export const DescribeInsightRulesInputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Include this value, if it was returned by the previous operation, to get the next set of rules.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        InsightRuleMaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in one operation. If you omit this parameter, the default of 500 is used.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInsightRulesInput' })

export type DescribeInsightRulesInput = z.infer<typeof DescribeInsightRulesInputSchema>

export const DimensionFiltersSchema = z
  .array(DimensionFilterSchema)
  .max(10)
  .meta({ ref: 'DimensionFilters' })

export type DimensionFilters = z.infer<typeof DimensionFiltersSchema>

export const DisableAlarmActionsInputSchema = z
  .object({
    AlarmNames: z.intersection(
      AlarmNamesSchema,
      z.any().meta({ description: 'The names of the alarms.' }),
    ),
  })
  .meta({ ref: 'DisableAlarmActionsInput' })

export type DisableAlarmActionsInput = z.infer<typeof DisableAlarmActionsInputSchema>

export const DisableInsightRulesInputSchema = z
  .object({
    RuleNames: z.intersection(
      InsightRuleNamesSchema,
      z
        .any()
        .meta({
          description:
            'An array of the rule names to disable. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
        }),
    ),
  })
  .meta({ ref: 'DisableInsightRulesInput' })

export type DisableInsightRulesInput = z.infer<typeof DisableInsightRulesInputSchema>

export const EnableAlarmActionsInputSchema = z
  .object({
    AlarmNames: z.intersection(
      AlarmNamesSchema,
      z.any().meta({ description: 'The names of the alarms.' }),
    ),
  })
  .meta({ ref: 'EnableAlarmActionsInput' })

export type EnableAlarmActionsInput = z.infer<typeof EnableAlarmActionsInputSchema>

export const EnableInsightRulesInputSchema = z
  .object({
    RuleNames: z.intersection(
      InsightRuleNamesSchema,
      z
        .any()
        .meta({
          description:
            'An array of the rule names to enable. If you need to find out the names of your rules, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html">DescribeInsightRules</a>.',
        }),
    ),
  })
  .meta({ ref: 'EnableInsightRulesInput' })

export type EnableInsightRulesInput = z.infer<typeof EnableInsightRulesInputSchema>

export const ExtendedStatisticsSchema = z
  .array(ExtendedStatisticSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'ExtendedStatistics' })

export type ExtendedStatistics = z.infer<typeof ExtendedStatisticsSchema>

export const GetDashboardInputSchema = z
  .object({
    DashboardName: z.intersection(
      DashboardNameSchema,
      z.any().meta({ description: 'The name of the dashboard to be described.' }),
    ),
  })
  .meta({ ref: 'GetDashboardInput' })

export type GetDashboardInput = z.infer<typeof GetDashboardInputSchema>

export const InsightRuleUnboundIntegerSchema = z.int().meta({ ref: 'InsightRuleUnboundInteger' })

export type InsightRuleUnboundInteger = z.infer<typeof InsightRuleUnboundIntegerSchema>

export const InsightRuleMetricListSchema = z
  .array(InsightRuleMetricNameSchema)
  .meta({ ref: 'InsightRuleMetricList' })

export type InsightRuleMetricList = z.infer<typeof InsightRuleMetricListSchema>

export const InsightRuleOrderBySchema = z
  .string()
  .regex(/[\x20-\x7E]+/)
  .min(1)
  .max(32)
  .meta({ ref: 'InsightRuleOrderBy' })

export type InsightRuleOrderBy = z.infer<typeof InsightRuleOrderBySchema>

export const GetInsightRuleReportInputSchema = z
  .object({
    RuleName: z.intersection(
      InsightRuleNameSchema,
      z.any().meta({ description: 'The name of the rule that you want to see data from.' }),
    ),
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The start time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
        }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The end time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
        }),
    ),
    Period: z.intersection(
      PeriodSchema,
      z
        .any()
        .meta({
          description:
            'The period, in seconds, to use for the statistics in the <code>InsightRuleMetricDatapoint</code> results.',
        }),
    ),
    MaxContributorCount: z
      .intersection(
        InsightRuleUnboundIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of contributors to include in the report. The range is 1 to 100. If you omit this, the default of 10 is used.',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        InsightRuleMetricListSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies which metrics to use for aggregation of contributor values for the report. You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>UniqueContributors</code> -- the number of unique contributors for each data point.</p> </li> <li> <p> <code>MaxContributorValue</code> -- the value of the top contributor for each data point. The identity of the contributor might change for each data point in the graph.</p> <p>If this rule aggregates by COUNT, the top contributor for each data point is the contributor with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is the contributor with the highest sum in the log field specified by the rule's <code>Value</code>, during that period.</p> </li> <li> <p> <code>SampleCount</code> -- the number of data points matched by the rule.</p> </li> <li> <p> <code>Sum</code> -- the sum of the values from all contributors during the time period represented by that data point.</p> </li> <li> <p> <code>Minimum</code> -- the minimum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Maximum</code> -- the maximum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Average</code> -- the average value from all contributors during the time period represented by that data point.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    OrderBy: z
      .intersection(
        InsightRuleOrderBySchema,
        z
          .any()
          .meta({
            description:
              'Determines what statistic to use to rank the contributors. Valid values are SUM and MAXIMUM.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetInsightRuleReportInput' })

export type GetInsightRuleReportInput = z.infer<typeof GetInsightRuleReportInputSchema>

export const GetMetricDataMaxDatapointsSchema = z.int().meta({ ref: 'GetMetricDataMaxDatapoints' })

export type GetMetricDataMaxDatapoints = z.infer<typeof GetMetricDataMaxDatapointsSchema>

export const LabelOptionsSchema = z
  .object({
    Timezone: z
      .intersection(
        GetMetricDataLabelTimezoneSchema,
        z
          .any()
          .meta({
            description:
              'The time zone to use for metric data return in this operation. The format is <code>+</code> or <code>-</code> followed by four digits. The first two digits indicate the number of hours ahead or behind of UTC, and the final two digits are the number of minutes. For example, +0130 indicates a time zone that is 1 hour and 30 minutes ahead of UTC. The default is +0000. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels that are associated with returned metrics display the correct time for your time zone. </p> <p>The <code>Timezone</code> value affects a label only if you have a time-based dynamic expression in the label. For more information about dynamic expressions in labels, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
  })
  .meta({ ref: 'LabelOptions' })

export type LabelOptions = z.infer<typeof LabelOptionsSchema>

export const GetMetricDataInputSchema = z
  .object({
    MetricDataQueries: z.intersection(
      MetricDataQueriesSchema,
      z
        .any()
        .meta({
          description:
            'The metric queries to be returned. A single <code>GetMetricData</code> call can include as many as 500 <code>MetricDataQuery</code> structures. Each of these structures can specify either a metric to retrieve, a Metrics Insights query, or a math expression to perform on retrieved data. ',
        }),
    ),
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "<p>The time stamp indicating the earliest data to be returned.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. </p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>StartTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>StartTime</code>.</p>",
        }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "<p>The time stamp indicating the latest data to be returned.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp.</p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>EndTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>EndTime</code>.</p>",
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Include this value, if it was returned by the previous <code>GetMetricData</code> operation, to get the next set of data points.',
          }),
      )
      .exactOptional(),
    ScanBy: z
      .intersection(
        ScanBySchema,
        z
          .any()
          .meta({
            description:
              'The order in which data points should be returned. <code>TimestampDescending</code> returns the newest data first and paginates when the <code>MaxDatapoints</code> limit is reached. <code>TimestampAscending</code> returns the oldest data first and paginates when the <code>MaxDatapoints</code> limit is reached.',
          }),
      )
      .exactOptional(),
    MaxDatapoints: z
      .intersection(
        GetMetricDataMaxDatapointsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of data points the request should return before paginating. If you omit this, the default of 100,800 is used.',
          }),
      )
      .exactOptional(),
    LabelOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels of returned data display the correct time for your time zone. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricDataInput' })

export type GetMetricDataInput = z.infer<typeof GetMetricDataInputSchema>

export const StatisticsSchema = z.array(StatisticSchema).min(1).max(5).meta({ ref: 'Statistics' })

export type Statistics = z.infer<typeof StatisticsSchema>

export const GetMetricStatisticsInputSchema = z
  .object({
    Namespace: z.intersection(
      NamespaceSchema,
      z.any().meta({ description: 'The namespace of the metric, with or without spaces.' }),
    ),
    MetricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the metric, with or without spaces.' }),
    ),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              'The dimensions. If the metric contains multiple dimensions, you must include a value for each dimension. CloudWatch treats each unique combination of dimensions as a separate metric. If a specific combination of dimensions was not published, you can\'t retrieve statistics for it. You must specify the same dimensions that were used when the metrics were created. For an example, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#dimension-combinations">Dimension Combinations</a> in the <i>Amazon CloudWatch User Guide</i>. For more information about specifying dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.',
          }),
      )
      .exactOptional(),
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time stamp that determines the first data point to return. Start times are evaluated relative to the time that CloudWatch receives the request.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-03T23:00:00Z).</p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p>',
        }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time stamp that determines the last data point to return.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-10T23:00:00Z).</p>',
        }),
    ),
    Period: z.intersection(
      PeriodSchema,
      z
        .any()
        .meta({
          description:
            '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
        }),
    ),
    Statistics: z
      .intersection(
        StatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The metric statistics, other than percentile. For percentile statistics, use <code>ExtendedStatistics</code>. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both.',
          }),
      )
      .exactOptional(),
    ExtendedStatistics: z
      .intersection(
        ExtendedStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The percentile statistics. Specify values between p0.0 and p100. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both. Percentile statistics are not available for metrics when any of the metric values are negative numbers.',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        StandardUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit for a given metric. If you omit <code>Unit</code>, all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricStatisticsInput' })

export type GetMetricStatisticsInput = z.infer<typeof GetMetricStatisticsInputSchema>

export const GetMetricStreamInputSchema = z
  .object({
    Name: z.intersection(
      MetricStreamNameSchema,
      z.any().meta({ description: 'The name of the metric stream to retrieve information about.' }),
    ),
  })
  .meta({ ref: 'GetMetricStreamInput' })

export type GetMetricStreamInput = z.infer<typeof GetMetricStreamInputSchema>

export const MetricWidgetSchema = z.string().meta({ ref: 'MetricWidget' })

export type MetricWidget = z.infer<typeof MetricWidgetSchema>

export const OutputFormatSchema = z.string().meta({ ref: 'OutputFormat' })

export type OutputFormat = z.infer<typeof OutputFormatSchema>

export const GetMetricWidgetImageInputSchema = z
  .object({
    MetricWidget: z.intersection(
      MetricWidgetSchema,
      z
        .any()
        .meta({
          description:
            '<p>A JSON string that defines the bitmap graph to be retrieved. The string includes the metrics to include in the graph, statistics, annotations, title, axis limits, and so on. You can include only one <code>MetricWidget</code> parameter in each <code>GetMetricWidgetImage</code> call.</p> <p>For more information about the syntax of <code>MetricWidget</code> see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Metric-Widget-Structure.html">GetMetricWidgetImage: Metric Widget Structure and Syntax</a>.</p> <p>If any metric on the graph could not load all the requested data points, an orange triangle with an exclamation point appears next to the graph legend.</p>',
        }),
    ),
    OutputFormat: z
      .intersection(
        OutputFormatSchema,
        z
          .any()
          .meta({
            description:
              '<p>The format of the resulting image. Only PNG images are supported.</p> <p>The default is <code>png</code>. If you specify <code>png</code>, the API returns an HTTP response with the content-type set to <code>text/xml</code>. The image data is in a <code>MetricWidgetImage</code> field. For example:</p> <p> <code> &lt;GetMetricWidgetImageResponse xmlns=&lt;URLstring&gt;&gt;</code> </p> <p> <code> &lt;GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;MetricWidgetImage&gt;</code> </p> <p> <code> iVBORw0KGgoAAAANSUhEUgAAAlgAAAGQEAYAAAAip...</code> </p> <p> <code> &lt;/MetricWidgetImage&gt;</code> </p> <p> <code> &lt;/GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;ResponseMetadata&gt;</code> </p> <p> <code> &lt;RequestId&gt;6f0d4192-4d42-11e8-82c1-f539a07e0e3b&lt;/RequestId&gt;</code> </p> <p> <code> &lt;/ResponseMetadata&gt;</code> </p> <p> <code>&lt;/GetMetricWidgetImageResponse&gt;</code> </p> <p>The <code>image/png</code> setting is intended only for custom HTTP requests. For most use cases, and all actions using an Amazon Web Services SDK, you should use <code>png</code>. If you specify <code>image/png</code>, the HTTP response has a content-type set to <code>image/png</code>, and the body of the response is a PNG image. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricWidgetImageInput' })

export type GetMetricWidgetImageInput = z.infer<typeof GetMetricWidgetImageInputSchema>

export const IncludeLinkedAccountsSchema = z.boolean().meta({ ref: 'IncludeLinkedAccounts' })

export type IncludeLinkedAccounts = z.infer<typeof IncludeLinkedAccountsSchema>

export const ListDashboardsInputSchema = z
  .object({
    DashboardNamePrefix: z
      .intersection(
        DashboardNamePrefixSchema,
        z
          .any()
          .meta({
            description:
              'If you specify this parameter, only the dashboards with names starting with the specified string are listed. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, ".", "-", and "_". ',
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
              'The token returned by a previous call to indicate that there is more data available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDashboardsInput' })

export type ListDashboardsInput = z.infer<typeof ListDashboardsInputSchema>

export const ListManagedInsightRulesInputSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' Include this value to get the next set of rules if the value was returned by the previous operation. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        InsightRuleMaxResultsSchema,
        z
          .any()
          .meta({
            description:
              ' The maximum number of results to return in one operation. If you omit this parameter, the default number is used. The default number is <code>100</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListManagedInsightRulesInput' })

export type ListManagedInsightRulesInput = z.infer<typeof ListManagedInsightRulesInputSchema>

export const ListMetricStreamsMaxResultsSchema = z
  .int()
  .min(1)
  .max(500)
  .meta({ ref: 'ListMetricStreamsMaxResults' })

export type ListMetricStreamsMaxResults = z.infer<typeof ListMetricStreamsMaxResultsSchema>

export const ListMetricStreamsInputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Include this value, if it was returned by the previous call, to get the next set of metric streams.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        ListMetricStreamsMaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in one operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMetricStreamsInput' })

export type ListMetricStreamsInput = z.infer<typeof ListMetricStreamsInputSchema>

export const RecentlyActiveSchema = z.literal('PT3H').meta({ ref: 'RecentlyActive' })

export type RecentlyActive = z.infer<typeof RecentlyActiveSchema>

export const ListMetricsInputSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The metric namespace to filter against. Only the namespace that matches exactly will be returned.',
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the metric to filter against. Only the metrics with names that match exactly will be returned.',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The dimensions to filter against. Only the dimensions that match exactly will be returned.',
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
              'The token returned by a previous call to indicate that there is more data available.',
          }),
      )
      .exactOptional(),
    RecentlyActive: z
      .intersection(
        RecentlyActiveSchema,
        z
          .any()
          .meta({
            description:
              '<p>To filter the results to show only metrics that have had data points published in the past three hours, specify this parameter with a value of <code>PT3H</code>. This is the only valid value for this parameter.</p> <p>The results that are returned are an approximation of the value you specify. There is a low probability that the returned results include metrics with last published data as much as 40 minutes more than the specified time interval.</p>',
          }),
      )
      .exactOptional(),
    IncludeLinkedAccounts: z
      .intersection(
        IncludeLinkedAccountsSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you are using this operation in a monitoring account, specify <code>true</code> to include metrics from source accounts in the returned data.</p> <p>The default is <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    OwningAccount: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'When you use this operation in a monitoring account, use this field to return metrics only from one source account. To do so, specify that source account ID in this field, and also specify <code>true</code> for <code>IncludeLinkedAccounts</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMetricsInput' })

export type ListMetricsInput = z.infer<typeof ListMetricsInputSchema>

export const ListTagsForResourceInputSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the CloudWatch resource that you want to view tags for.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const ManagedRulesSchema = z.array(ManagedRuleSchema).meta({ ref: 'ManagedRules' })

export type ManagedRules = z.infer<typeof ManagedRulesSchema>

export const MetricDataSchema = z.array(MetricDatumSchema).meta({ ref: 'MetricData' })

export type MetricData = z.infer<typeof MetricDataSchema>

export const MetricStreamNamesSchema = z
  .array(MetricStreamNameSchema)
  .meta({ ref: 'MetricStreamNames' })

export type MetricStreamNames = z.infer<typeof MetricStreamNamesSchema>

export const PutAnomalyDetectorInputSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The namespace of the metric to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the metric to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              'The metric dimensions to create the anomaly detection model for.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Stat: z
      .intersection(
        AnomalyDetectorMetricStatSchema,
        z
          .any()
          .meta({
            description:
              'The statistic to use for the metric and the anomaly detection model.Use SingleMetricAnomalyDetector.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Configuration: z
      .intersection(
        AnomalyDetectorConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude when training and updating the model. You can specify as many as 10 time ranges.</p> <p>The configuration can also include the time zone to use for the metric.</p>',
          }),
      )
      .exactOptional(),
    SingleMetricAnomalyDetector: z
      .intersection(
        SingleMetricAnomalyDetectorSchema,
        z
          .any()
          .meta({
            description:
              '<p>A single metric anomaly detector to be created.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMatchAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the property <code>SingleMetricAnomalyDetector</code>.</p>',
          }),
      )
      .exactOptional(),
    MetricMathAnomalyDetector: z
      .intersection(
        MetricMathAnomalyDetectorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The metric math anomaly detector to be created.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the property <code>MetricMathAnomalyDetector</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutAnomalyDetectorInput' })

export type PutAnomalyDetectorInput = z.infer<typeof PutAnomalyDetectorInputSchema>

export const PutCompositeAlarmInputSchema = z
  .object({
    ActionsEnabled: z
      .intersection(
        ActionsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether actions should be executed during any changes to the alarm state of the composite alarm. The default is <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
    AlarmActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> | <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i> </code> </p>',
          }),
      )
      .exactOptional(),
    AlarmDescription: z
      .intersection(
        AlarmDescriptionSchema,
        z.any().meta({ description: 'The description for the composite alarm.' }),
      )
      .exactOptional(),
    AlarmName: z.intersection(
      AlarmNameSchema,
      z
        .any()
        .meta({
          description:
            'The name for the composite alarm. This name must be unique within the Region.',
        }),
    ),
    AlarmRule: z.intersection(
      AlarmRuleSchema,
      z
        .any()
        .meta({
          description:
            '<p>An expression that specifies which other alarms are to be evaluated to determine this composite alarm\'s state. For each alarm that you reference, you designate a function that specifies whether that alarm needs to be in ALARM state, OK state, or INSUFFICIENT_DATA state. You can use operators (AND, OR and NOT) to combine multiple functions in a single expression. You can use parenthesis to logically group the functions in your expression.</p> <p>You can use either alarm names or ARNs to reference the other alarms that are to be evaluated.</p> <p>Functions can include the following:</p> <ul> <li> <p> <code>ALARM("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in ALARM state.</p> </li> <li> <p> <code>OK("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in OK state.</p> </li> <li> <p> <code>INSUFFICIENT_DATA("<i>alarm-name</i> or <i>alarm-ARN</i>")</code> is TRUE if the named alarm is in INSUFFICIENT_DATA state.</p> </li> <li> <p> <code>TRUE</code> always evaluates to TRUE.</p> </li> <li> <p> <code>FALSE</code> always evaluates to FALSE.</p> </li> </ul> <p>TRUE and FALSE are useful for testing a complex <code>AlarmRule</code> structure, and for testing your alarm actions.</p> <p>Alarm names specified in <code>AlarmRule</code> can be surrounded with double-quotes ("), but do not have to be.</p> <p>The following are some examples of <code>AlarmRule</code>:</p> <ul> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND ALARM(DiskReadOpsTooHigh)</code> specifies that the composite alarm goes into ALARM state only if both CPUUtilizationTooHigh and DiskReadOpsTooHigh alarms are in ALARM state.</p> </li> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND NOT ALARM(DeploymentInProgress)</code> specifies that the alarm goes to ALARM state if CPUUtilizationTooHigh is in ALARM state and DeploymentInProgress is not in ALARM state. This example reduces alarm noise during a known deployment window.</p> </li> <li> <p> <code>(ALARM(CPUUtilizationTooHigh) OR ALARM(DiskReadOpsTooHigh)) AND OK(NetworkOutTooHigh)</code> goes into ALARM state if CPUUtilizationTooHigh OR DiskReadOpsTooHigh is in ALARM state, and if NetworkOutTooHigh is in OK state. This provides another example of using a composite alarm to prevent noise. This rule ensures that you are not notified with an alarm action on high CPU or disk usage if a known network problem is also occurring.</p> </li> </ul> <p>The <code>AlarmRule</code> can specify as many as 100 "children" alarms. The <code>AlarmRule</code> expression can have as many as 500 elements. Elements are child alarms, TRUE or FALSE statements, and parentheses.</p>',
        }),
    ),
    InsufficientDataActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>',
          }),
      )
      .exactOptional(),
    OKActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>',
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
              '<p>A list of key-value pairs to associate with the composite alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.</p>',
          }),
      )
      .exactOptional(),
    ActionsSuppressor: z
      .intersection(
        AlarmArnSchema,
        z
          .any()
          .meta({
            description:
              ' Actions will be suppressed if the suppressor alarm is in the <code>ALARM</code> state. <code>ActionsSuppressor</code> can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ',
          }),
      )
      .exactOptional(),
    ActionsSuppressorWaitPeriod: z
      .intersection(
        SuppressorPeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>WaitPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
          }),
      )
      .exactOptional(),
    ActionsSuppressorExtensionPeriod: z
      .intersection(
        SuppressorPeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>ExtensionPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutCompositeAlarmInput' })

export type PutCompositeAlarmInput = z.infer<typeof PutCompositeAlarmInputSchema>

export const PutDashboardInputSchema = z
  .object({
    DashboardName: z.intersection(
      DashboardNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the dashboard. If a dashboard with this name already exists, this call modifies that dashboard, replacing its current contents. Otherwise, a new dashboard is created. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, "-", and "_". This parameter is required.',
        }),
    ),
    DashboardBody: z.intersection(
      DashboardBodySchema,
      z
        .any()
        .meta({
          description:
            '<p>The detailed information about the dashboard in JSON format, including the widgets to include and their location on the dashboard. This parameter is required.</p> <p>For more information about the syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html">Dashboard Body Structure and Syntax</a>.</p>',
        }),
    ),
  })
  .meta({ ref: 'PutDashboardInput' })

export type PutDashboardInput = z.infer<typeof PutDashboardInputSchema>

export const PutInsightRuleInputSchema = z
  .object({
    RuleName: z.intersection(
      InsightRuleNameSchema,
      z.any().meta({ description: 'A unique name for the rule.' }),
    ),
    RuleState: z
      .intersection(
        InsightRuleStateSchema,
        z
          .any()
          .meta({ description: 'The state of the rule. Valid values are ENABLED and DISABLED.' }),
      )
      .exactOptional(),
    RuleDefinition: z.intersection(
      InsightRuleDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The definition of the rule, as a JSON object. For details on the valid syntax, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-RuleSyntax.html">Contributor Insights Rule Syntax</a>.',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of key-value pairs to associate with the Contributor Insights rule. You can associate as many as 50 tags with a rule.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p> <p>To be able to associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission.</p> <p>If you are using this operation to update an existing Contributor Insights rule, any tags you specify in this parameter are ignored. To change the tags of an existing rule, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutInsightRuleInput' })

export type PutInsightRuleInput = z.infer<typeof PutInsightRuleInputSchema>

export const PutManagedInsightRulesInputSchema = z
  .object({
    ManagedRules: z.intersection(
      ManagedRulesSchema,
      z.any().meta({ description: ' A list of <code>ManagedRules</code> to enable. ' }),
    ),
  })
  .meta({ ref: 'PutManagedInsightRulesInput' })

export type PutManagedInsightRulesInput = z.infer<typeof PutManagedInsightRulesInputSchema>

export const PutMetricAlarmInputSchema = z
  .object({
    AlarmName: z.intersection(
      AlarmNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name for the alarm. This name must be unique within the Region.</p> <p>The name must contain only UTF-8 characters, and can't contain ASCII control characters</p>",
        }),
    ),
    AlarmDescription: z
      .intersection(
        AlarmDescriptionSchema,
        z.any().meta({ description: 'The description for the alarm.' }),
      )
      .exactOptional(),
    ActionsEnabled: z
      .intersection(
        ActionsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether actions should be executed during any changes to the alarm state. The default is <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
    OKActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AlarmActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    InsufficientDataActions: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SNS notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name for the metric associated with the alarm. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>If you are creating an alarm based on a math expression, you cannot specify this parameter, or any of the <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters. Instead, you specify all this information in the <code>Metrics</code> array.</p>',
          }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The namespace for the metric associated specified in <code>MetricName</code>.',
          }),
      )
      .exactOptional(),
    Statistic: z
      .intersection(
        StatisticSchema,
        z
          .any()
          .meta({
            description:
              'The statistic for the metric specified in <code>MetricName</code>, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.',
          }),
      )
      .exactOptional(),
    ExtendedStatistic: z
      .intersection(
        ExtendedStatisticSchema,
        z
          .any()
          .meta({
            description:
              'The percentile statistic for the metric specified in <code>MetricName</code>. Specify a value between p0.0 and p100. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description: 'The dimensions for the metric specified in <code>MetricName</code>.',
          }),
      )
      .exactOptional(),
    Period: z
      .intersection(
        PeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p>The length, in seconds, used each time the metric specified in <code>MetricName</code> is evaluated. Valid values are 10, 30, and any multiple of 60.</p> <p> <code>Period</code> is required for alarms based on static thresholds. If you are creating an alarm based on a metric math expression, you specify the period for each metric within the objects in the <code>Metrics</code> array.</p> <p>Be sure to specify 10 or 30 only for metrics that are stored by a <code>PutMetricData</code> call with a <code>StorageResolution</code> of 1. If you specify a period of 10 or 30 for a metric that does not have sub-minute resolution, the alarm still attempts to gather data at the period rate that you specify. In this case, it does not receive data for the attempts that do not correspond to a one-minute data resolution, and the alarm might often lapse into INSUFFICENT_DATA status. Specifying 10 or 30 also sets this alarm as a high-resolution alarm, which has a higher charge than other alarms. For more information about pricing, see <a href="https://aws.amazon.com/cloudwatch/pricing/">Amazon CloudWatch Pricing</a>.</p> <p>An alarm\'s total current evaluation period can be no longer than one day, so <code>Period</code> multiplied by <code>EvaluationPeriods</code> cannot be more than 86,400 seconds.</p>',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        StandardUnitSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unit of measure for the statistic. For example, the units for the Amazon EC2 NetworkIn metric are Bytes because NetworkIn tracks the number of bytes that an instance receives on all network interfaces. You can also specify a unit when you create a custom metric. Units help provide conceptual meaning to your data. Metric data points that specify a unit of measure, such as Percent, are aggregated separately.</p> <p>If you don't specify <code>Unit</code>, CloudWatch retrieves all unit types that have been published for the metric and attempts to evaluate the alarm. Usually, metrics are published with only one unit, so the alarm works as intended.</p> <p>However, if the metric is published with multiple types of units and you don't specify a unit, the alarm's behavior is not defined and it behaves unpredictably.</p> <p>We recommend omitting <code>Unit</code> so that you don't inadvertently specify an incorrect unit that is not published for this metric. Doing so causes the alarm to be stuck in the <code>INSUFFICIENT DATA</code> state.</p>",
          }),
      )
      .exactOptional(),
    EvaluationPeriods: z.intersection(
      EvaluationPeriodsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of periods over which data is compared to the specified threshold. If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies that number. If you are setting an "M out of N" alarm, this value is the N.</p> <p>An alarm\'s total current evaluation period can be no longer than one day, so this number multiplied by <code>Period</code> cannot be more than 86,400 seconds.</p>',
        }),
    ),
    DatapointsToAlarm: z
      .intersection(
        DatapointsToAlarmSchema,
        z
          .any()
          .meta({
            description:
              'The number of data points that must be breaching to trigger the alarm. This is used only if you are setting an "M out of N" alarm. In that case, this value is the M. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation">Evaluating an Alarm</a> in the <i>Amazon CloudWatch User Guide</i>.',
          }),
      )
      .exactOptional(),
    Threshold: z
      .intersection(
        ThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value against which the specified statistic is compared.</p> <p>This parameter is required for alarms based on static thresholds, but should not be used for alarms based on anomaly detection models.</p>',
          }),
      )
      .exactOptional(),
    ComparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p> The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.</p> <p>The values <code>LessThanLowerOrGreaterThanUpperThreshold</code>, <code>LessThanLowerThreshold</code>, and <code>GreaterThanUpperThreshold</code> are used only for alarms based on anomaly detection models.</p>',
        }),
    ),
    TreatMissingData: z
      .intersection(
        TreatMissingDataSchema,
        z
          .any()
          .meta({
            description:
              '<p> Sets how this alarm is to handle missing data points. If <code>TreatMissingData</code> is omitted, the default behavior of <code>missing</code> is used. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data">Configuring How CloudWatch Alarms Treats Missing Data</a>.</p> <p>Valid Values: <code>breaching | notBreaching | ignore | missing</code> </p> <note> <p>Alarms that evaluate metrics in the <code>AWS/DynamoDB</code> namespace always <code>ignore</code> missing data even if you choose a different option for <code>TreatMissingData</code>. When an <code>AWS/DynamoDB</code> metric has missing data, alarms that evaluate that metric remain in their current state.</p> </note>',
          }),
      )
      .exactOptional(),
    EvaluateLowSampleCountPercentile: z
      .intersection(
        EvaluateLowSampleCountPercentileSchema,
        z
          .any()
          .meta({
            description:
              '<p> Used only for alarms based on percentiles. If you specify <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If you specify <code>evaluate</code> or omit this parameter, the alarm is always evaluated and possibly changes state no matter how many data points are available. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#percentiles-with-low-samples">Percentile-Based CloudWatch Alarms and Low Data Samples</a>.</p> <p>Valid Values: <code>evaluate | ignore</code> </p>',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricDataQueriesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of <code>MetricDataQuery</code> structures that enable you to create an alarm based on the result of a metric math expression. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>Each item in the <code>Metrics</code> array either retrieves a metric or performs a math expression.</p> <p>One item in the <code>Metrics</code> array is the expression that the alarm watches. You designate this expression by setting <code>ReturnData</code> to true for this object in the array. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDataQuery.html">MetricDataQuery</a>.</p> <p>If you use the <code>Metrics</code> parameter, you cannot include the <code>MetricName</code>, <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters of <code>PutMetricAlarm</code> in the same operation. Instead, you retrieve the metrics you are using in your math expression as part of the <code>Metrics</code> array.</p>',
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
              '<p>A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>If you are using this operation to update an existing alarm, any tags you specify in this parameter are ignored. To change the tags of an existing alarm, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
          }),
      )
      .exactOptional(),
    ThresholdMetricId: z
      .intersection(
        MetricIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>If this is an alarm based on an anomaly detection model, make this value match the ID of the <code>ANOMALY_DETECTION_BAND</code> function.</p> <p>For an example of how to use this parameter, see the <b>Anomaly Detection Model Alarm</b> example on this page.</p> <p>If your alarm uses this parameter, it cannot have Auto Scaling actions.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutMetricAlarmInput' })

export type PutMetricAlarmInput = z.infer<typeof PutMetricAlarmInputSchema>

export const PutMetricDataInputSchema = z
  .object({
    Namespace: z.intersection(
      NamespaceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace for the metric data. You can use ASCII characters for the namespace, except for control characters which are not supported.</p> <p>To avoid conflicts with Amazon Web Services service namespaces, you should not specify a namespace that begins with <code>AWS/</code> </p>',
        }),
    ),
    MetricData: z.intersection(
      MetricDataSchema,
      z
        .any()
        .meta({
          description:
            'The data for the metric. The array can include no more than 1000 metrics per call.',
        }),
    ),
  })
  .meta({ ref: 'PutMetricDataInput' })

export type PutMetricDataInput = z.infer<typeof PutMetricDataInputSchema>

export const PutMetricStreamInputSchema = z
  .object({
    Name: z.intersection(
      MetricStreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you are creating a new metric stream, this is the name for the new stream. The name must be different than the names of other metric streams in this account and Region.</p> <p>If you are updating a metric stream, specify the name of that stream here.</p> <p>Valid characters are A-Z, a-z, 0-9, "-" and "_".</p>',
        }),
    ),
    IncludeFilters: z
      .intersection(
        MetricStreamFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you specify this parameter, the stream sends only the metrics from the metric namespaces that you specify here.</p> <p>You cannot include <code>IncludeFilters</code> and <code>ExcludeFilters</code> in the same operation.</p>',
          }),
      )
      .exactOptional(),
    ExcludeFilters: z
      .intersection(
        MetricStreamFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you specify this parameter, the stream sends metrics from all metric namespaces except for the namespaces that you specify here.</p> <p>You cannot include <code>ExcludeFilters</code> and <code>IncludeFilters</code> in the same operation.</p>',
          }),
      )
      .exactOptional(),
    FirehoseArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon Kinesis Data Firehose delivery stream to use for this metric stream. This Amazon Kinesis Data Firehose delivery stream must already exist and must be in the same account as the metric stream.',
        }),
    ),
    RoleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of an IAM role that this metric stream will use to access Amazon Kinesis Data Firehose resources. This IAM role must already exist and must be in the same account as the metric stream. This IAM role must include the following permissions:</p> <ul> <li> <p>firehose:PutRecord</p> </li> <li> <p>firehose:PutRecordBatch</p> </li> </ul>',
        }),
    ),
    OutputFormat: z.intersection(
      MetricStreamOutputFormatSchema,
      z
        .any()
        .meta({
          description:
            'The output format for the stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>. For more information about metric stream output formats, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams-formats.html"> Metric streams output formats</a>.',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of key-value pairs to associate with the metric stream. You can associate as many as 50 tags with a metric stream.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>You can use this parameter only when you are creating a new metric stream. If you are using this operation to update an existing metric stream, any tags you specify in this parameter are ignored. To change the tags of an existing metric stream, use <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html">TagResource</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
          }),
      )
      .exactOptional(),
    StatisticsConfigurations: z
      .intersection(
        MetricStreamStatisticsConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              '<p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use this parameter to have the metric stream also send additional statistics in the stream. This array can have up to 100 members.</p> <p>For each entry in this array, you specify one or more metrics and the list of additional statistics to stream for those metrics. The additional statistics that you can stream depend on the stream\'s <code>OutputFormat</code>. If the <code>OutputFormat</code> is <code>json</code>, you can stream any additional statistic that is supported by CloudWatch, listed in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html"> CloudWatch statistics definitions</a>. If the <code>OutputFormat</code> is <code>opentelemetry0.7</code>, you can stream percentile statistics such as p95, p99.9, and so on.</p>',
          }),
      )
      .exactOptional(),
    IncludeLinkedAccountsMetrics: z
      .intersection(
        IncludeLinkedAccountsMetricsSchema,
        z
          .any()
          .meta({
            description:
              'If you are creating a metric stream in a monitoring account, specify <code>true</code> to include metrics from source accounts in the metric stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutMetricStreamInput' })

export type PutMetricStreamInput = z.infer<typeof PutMetricStreamInputSchema>

export const SetAlarmStateInputSchema = z
  .object({
    AlarmName: z.intersection(
      AlarmNameSchema,
      z.any().meta({ description: 'The name of the alarm.' }),
    ),
    StateValue: z.intersection(
      StateValueSchema,
      z.any().meta({ description: 'The value of the state.' }),
    ),
    StateReason: z.intersection(
      StateReasonSchema,
      z
        .any()
        .meta({
          description: 'The reason that this alarm is set to this specific state, in text format.',
        }),
    ),
    StateReasonData: z
      .intersection(
        StateReasonDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reason that this alarm is set to this specific state, in JSON format.</p> <p>For SNS or EC2 alarm actions, this is just informational. But for EC2 Auto Scaling or application Auto Scaling alarm actions, the Auto Scaling policy uses the information in this field to take the correct action.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SetAlarmStateInput' })

export type SetAlarmStateInput = z.infer<typeof SetAlarmStateInputSchema>

export const StartMetricStreamsInputSchema = z
  .object({
    Names: z.intersection(
      MetricStreamNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The array of the names of metric streams to start streaming.</p> <p>This is an "all or nothing" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will start streaming.</p>',
        }),
    ),
  })
  .meta({ ref: 'StartMetricStreamsInput' })

export type StartMetricStreamsInput = z.infer<typeof StartMetricStreamsInputSchema>

export const StopMetricStreamsInputSchema = z
  .object({
    Names: z.intersection(
      MetricStreamNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The array of the names of metric streams to stop streaming.</p> <p>This is an "all or nothing" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will stop streaming.</p>',
        }),
    ),
  })
  .meta({ ref: 'StopMetricStreamsInput' })

export type StopMetricStreamsInput = z.infer<typeof StopMetricStreamsInputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceInputSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the CloudWatch resource that you\'re adding tags to.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of key-value pairs to associate with the alarm.' }),
    ),
  })
  .meta({ ref: 'TagResourceInput' })

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the CloudWatch resource that you\'re removing tags from.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The list of tag keys to remove from the resource.' }),
    ),
  })
  .meta({ ref: 'UntagResourceInput' })

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
