import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AggregationSchema = Schema.Struct({
  alignmentPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The alignment_period specifies a time interval, in seconds, that is used to divide the data in all the time series into consistent blocks of time. This will be done before the per-series aligner can be applied to the data.The value must be at least 60 seconds. If a per-series aligner other than ALIGN_NONE is specified, this field is required or an error is returned. If no per-series aligner is specified, or the aligner ALIGN_NONE is specified, then this field is ignored.The maximum value of the alignment_period is 2 years, or 104 weeks.',
    }),
  ),
  crossSeriesReducer: Schema.optionalKey(
    Schema.Literals([
      'REDUCE_NONE',
      'REDUCE_MEAN',
      'REDUCE_MIN',
      'REDUCE_MAX',
      'REDUCE_SUM',
      'REDUCE_STDDEV',
      'REDUCE_COUNT',
      'REDUCE_COUNT_TRUE',
      'REDUCE_COUNT_FALSE',
      'REDUCE_FRACTION_TRUE',
      'REDUCE_PERCENTILE_99',
      'REDUCE_PERCENTILE_95',
      'REDUCE_PERCENTILE_50',
      'REDUCE_PERCENTILE_05',
    ]).annotate({
      description:
        'The reduction operation to be used to combine time series into a single time series, where the value of each data point in the resulting series is a function of all the already aligned values in the input time series.Not all reducer operations can be applied to all time series. The valid choices depend on the metric_kind and the value_type of the original time series. Reduction can yield a time series with a different metric_kind or value_type than the input time series.Time series data must first be aligned (see per_series_aligner) in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified, and must not be ALIGN_NONE. An alignment_period must also be specified; otherwise, an error is returned.',
    }),
  ),
  groupByFields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of fields to preserve when cross_series_reducer is specified. The group_by_fields determine how the time series are partitioned into subsets prior to applying the aggregation operation. Each subset contains time series that have the same value for each of the grouping fields. Each individual time series is a member of exactly one subset. The cross_series_reducer is applied to each subset of time series. It is not possible to reduce across different resource types, so this field implicitly contains resource.type. Fields not specified in group_by_fields are aggregated away. If group_by_fields is not specified and all the time series have the same resource type, then the time series are aggregated into a single output time series. If cross_series_reducer is not defined, this field is ignored.',
    }),
  ),
  perSeriesAligner: Schema.optionalKey(
    Schema.Literals([
      'ALIGN_NONE',
      'ALIGN_DELTA',
      'ALIGN_RATE',
      'ALIGN_INTERPOLATE',
      'ALIGN_NEXT_OLDER',
      'ALIGN_MIN',
      'ALIGN_MAX',
      'ALIGN_MEAN',
      'ALIGN_COUNT',
      'ALIGN_SUM',
      'ALIGN_STDDEV',
      'ALIGN_COUNT_TRUE',
      'ALIGN_COUNT_FALSE',
      'ALIGN_FRACTION_TRUE',
      'ALIGN_PERCENTILE_99',
      'ALIGN_PERCENTILE_95',
      'ALIGN_PERCENTILE_50',
      'ALIGN_PERCENTILE_05',
      'ALIGN_PERCENT_CHANGE',
    ]).annotate({
      description:
        'An Aligner describes how to bring the data points in a single time series into temporal alignment. Except for ALIGN_NONE, all alignments cause all the data points in an alignment_period to be mathematically grouped together, resulting in a single data point for each alignment_period with end timestamp at the end of the period.Not all alignment operations may be applied to all time series. The valid choices depend on the metric_kind and value_type of the original time series. Alignment can change the metric_kind or the value_type of the time series.Time series data must be aligned in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified and not equal to ALIGN_NONE and alignment_period must be specified; otherwise, an error is returned.',
    }),
  ),
}).annotate({
  description:
    'Describes how to combine multiple time series to provide a different view of the data. Aggregation of time series is done in two steps. First, each time series in the set is aligned to the same time interval boundaries, then the set of time series is optionally reduced in number.Alignment consists of applying the per_series_aligner operation to each time series after its data has been divided into regular alignment_period time intervals. This process takes all of the data points in an alignment period, applies a mathematical transformation such as averaging, minimum, maximum, delta, etc., and converts them into a single data point per period.Reduction is when the aligned and transformed time series can optionally be combined, reducing the number of time series through similar mathematical transformations. Reduction involves applying a cross_series_reducer to all the time series, optionally sorting the time series into subsets with group_by_fields, and applying the reducer to each subset.The raw time series data can contain a huge amount of information from multiple sources. Alignment and reduction transforms this mass of data into a more manageable and representative collection of data, for example "the 95% latency across the average of all tasks in a cluster". This representative data can be more easily graphed and comprehended, and the individual time series data is still available for later drilldown. For more details, see Filtering and aggregation (https://cloud.google.com/monitoring/api/v3/aggregation).',
})

export type Aggregation = Schema.Schema.Type<typeof AggregationSchema>

export const ParameterSchema = Schema.Struct({
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'A floating-point parameter value.' }),
  ),
  intValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'An integer parameter value.' }),
  ),
}).annotate({
  description:
    'Preview: Parameter value applied to the aggregation function. This is a preview feature and may be subject to change before final release.',
})

export type Parameter = Schema.Schema.Type<typeof ParameterSchema>

export const AggregationFunctionSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description:
        'Optional. Parameters applied to the aggregation function. Only used for functions that require them.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The type of aggregation function, must be one of the following: "none" - no function. "percentile" - APPROX_QUANTILES() - 1 parameter numeric value "average" - AVG() "count" - COUNT() "count-distinct" - COUNT(DISTINCT) "count-distinct-approx" - APPROX_COUNT_DISTINCT() "max" - MAX() "min" - MIN() "sum" - SUM()',
    }),
  ),
}).annotate({
  description:
    'Preview: An identifier for an aggregation function. Aggregation functions are SQL functions that group or transform data from multiple points to a single point. This is a preview feature and may be subject to change before final release.',
})

export type AggregationFunction = Schema.Schema.Type<typeof AggregationFunctionSchema>

export const AlertChartSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the alert policy. The format is: projects/[PROJECT_ID_OR_NUMBER]/alertPolicies/[ALERT_POLICY_ID] ',
    }),
  ),
}).annotate({ description: 'A chart that displays alert policy data.' })

export type AlertChart = Schema.Schema.Type<typeof AlertChartSchema>

export const AxisSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'The label of the axis.' })),
  scale: Schema.optionalKey(
    Schema.Literals(['SCALE_UNSPECIFIED', 'LINEAR', 'LOG10']).annotate({
      description: 'The axis scale. By default, a linear scale is used.',
    }),
  ),
}).annotate({ description: 'A chart axis.' })

export type Axis = Schema.Schema.Type<typeof AxisSchema>

export const BreakdownSchema = Schema.Struct({
  aggregationFunction: Schema.optionalKey(
    AggregationFunctionSchema.annotate({
      description:
        'Required. The Aggregation function is applied across all data in each breakdown created.',
    }),
  ),
  column: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the column in the dataset containing the breakdown values.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. A limit to the number of breakdowns. If set to zero then all possible breakdowns are applied. The list of breakdowns is dependent on the value of the sort_order field.',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Literals([
      'SORT_ORDER_UNSPECIFIED',
      'SORT_ORDER_NONE',
      'SORT_ORDER_ASCENDING',
      'SORT_ORDER_DESCENDING',
    ]).annotate({
      description: 'Required. The sort order is applied to the values of the breakdown column.',
    }),
  ),
}).annotate({
  description:
    'Preview: A breakdown is an aggregation applied to the measures over a specified column. A breakdown can result in multiple series across a category for the provided measure. This is a preview feature and may be subject to change before final release.',
})

export type Breakdown = Schema.Schema.Type<typeof BreakdownSchema>

export const ChartOptionsSchema = Schema.Struct({
  displayHorizontal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Preview: Configures whether the charted values are shown on the horizontal or vertical axis. By default, values are represented the vertical axis. This is a preview feature and may be subject to change before final release.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'COLOR', 'X_RAY', 'STATS']).annotate({
      description: 'The chart mode.',
    }),
  ),
}).annotate({ description: 'Options to control visual rendering of a chart.' })

export type ChartOptions = Schema.Schema.Type<typeof ChartOptionsSchema>

export const CollapsibleGroupSchema = Schema.Struct({
  collapsed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The collapsed state of the widget on first page load.',
    }),
  ),
}).annotate({
  description:
    'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
})

export type CollapsibleGroup = Schema.Schema.Type<typeof CollapsibleGroupSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ErrorReportingPanelSchema = Schema.Struct({
  projectNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The resource name of the Google Cloud Platform project. Written as projects/{projectID} or projects/{projectNumber}, where {projectID} and {projectNumber} can be found in the Google Cloud console (https://support.google.com/cloud/answer/6158840).Examples: projects/my-project-123, projects/5551234.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to version, which can be changed whenever new code is deployed.Contains the service name for error reports extracted from Google App Engine logs or default if the App Engine default service is used.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
    }),
  ),
}).annotate({ description: 'A widget that displays a list of error groups.' })

export type ErrorReportingPanel = Schema.Schema.Type<typeof ErrorReportingPanelSchema>

export const MonitoredResourceSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Required. Values for all of the labels listed in the associated monitored resource descriptor. For example, Compute Engine VM instances use the labels "project_id", "instance_id", and "zone".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The monitored resource type. This field must match the type field of a MonitoredResourceDescriptor object. For example, the type of a Compute Engine VM instance is gce_instance. For a list of types, see Monitoring resource types (https://cloud.google.com/monitoring/api/resources) and Logging resource types (https://cloud.google.com/logging/docs/api/v2/resource-list).',
    }),
  ),
}).annotate({
  description:
    'An object representing a resource that can be used for monitoring, logging, billing, or other purposes. Examples include virtual machine instances, databases, and storage devices such as disks. The type field identifies a MonitoredResourceDescriptor object that describes the resource\'s schema. Information in the labels field identifies the actual resource and its attributes according to the schema. For example, a particular Compute Engine VM instance could be represented by the following object, because the MonitoredResourceDescriptor for "gce_instance" has labels "project_id", "instance_id" and "zone": { "type": "gce_instance", "labels": { "project_id": "my-project", "instance_id": "12345678901234", "zone": "us-central1-a" }} ',
})

export type MonitoredResource = Schema.Schema.Type<typeof MonitoredResourceSchema>

export const IncidentListSchema = Schema.Struct({
  monitoredResources: Schema.optionalKey(
    Schema.Array(MonitoredResourceSchema).annotate({
      description:
        "Optional. The monitored resource for which incidents are listed. The resource doesn't need to be fully specified. That is, you can specify the resource type but not the values of the resource labels. The resource type and labels are used for filtering.",
    }),
  ),
  policyNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. A list of alert policy names to filter the incident list by. Don't include the project ID prefix in the policy name. For example, use alertPolicies/utilization.",
    }),
  ),
}).annotate({ description: 'A widget that displays a list of incidents' })

export type IncidentList = Schema.Schema.Type<typeof IncidentListSchema>

export const LogsPanelSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A filter that chooses which log entries to return. See Advanced Logs Queries (https://cloud.google.com/logging/docs/view/advanced-queries). Only log entries that match the filter are returned. An empty filter matches all log entries.',
    }),
  ),
  resourceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of logging resources to collect logs for. Currently only projects are supported. If empty, the widget will default to the host project.',
    }),
  ),
}).annotate({ description: 'A widget that displays a stream of log.' })

export type LogsPanel = Schema.Schema.Type<typeof LogsPanelSchema>

export const DimensionSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the column in the source SQL query that is used to chart the dimension.',
    }),
  ),
  columnType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The type of the dimension column. This is relevant only if one of the bin_size fields is set. If it is empty, the type TIMESTAMP or INT64 will be assumed based on which bin_size field is set. If populated, this should be set to one of the following types: DATE, TIME, DATETIME, TIMESTAMP, BIGNUMERIC, INT64, NUMERIC, FLOAT64.',
    }),
  ),
  floatBinSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. float_bin_size is used when the column type used for a dimension is a floating point numeric column.',
    }),
  ),
  maxBinCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A limit to the number of bins generated. When 0 is specified, the maximum count is not enforced.',
    }),
  ),
  numericBinSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'numeric_bin_size is used when the column type used for a dimension is numeric or string.',
    }),
  ),
  sortColumn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The column name to sort on for binning. This column can be the same column as this dimension or any other column used as a measure in the results. If sort_order is set to NONE, then this value is not used.',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Literals([
      'SORT_ORDER_UNSPECIFIED',
      'SORT_ORDER_NONE',
      'SORT_ORDER_ASCENDING',
      'SORT_ORDER_DESCENDING',
    ]).annotate({ description: 'The sort order applied to the sort column.' }),
  ),
  timeBinSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'time_bin_size is used when the data type specified by column is a time type and the bin size is determined by a time duration. If column_type is DATE, this must be a whole value multiple of 1 day. If column_type is TIME, this must be less than or equal to 24 hours.',
    }),
  ),
}).annotate({
  description:
    'A chart dimension. Dimensions are a structured label, class, or category for a set of measurements in your data.',
})

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const MeasureSchema = Schema.Struct({
  aggregationFunction: Schema.optionalKey(
    AggregationFunctionSchema.annotate({
      description:
        'Required. The aggregation function applied to the input column. This must not be set to "none" unless binning is disabled on the dimension. The aggregation function is used to group points on the dimension bins.',
    }),
  ),
  column: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The column name within in the dataset used for the measure.',
    }),
  ),
}).annotate({
  description:
    'A chart measure. Measures represent a measured property in your chart data such as rainfall in inches, number of units sold, revenue gained, etc.',
})

export type Measure = Schema.Schema.Type<typeof MeasureSchema>

export const OpsAnalyticsQuerySchema = Schema.Struct({
  sql: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A SQL query to fetch time series, category series, or numeric series data.',
    }),
  ),
}).annotate({
  description:
    'Preview: A query that produces an aggregated response and supporting data. This is a preview feature and may be subject to change before final release.',
})

export type OpsAnalyticsQuery = Schema.Schema.Type<typeof OpsAnalyticsQuerySchema>

export const IntervalSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
    }),
  ),
}).annotate({
  description:
    'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
})

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const PickTimeSeriesFilterSchema = Schema.Struct({
  direction: Schema.optionalKey(
    Schema.Literals(['DIRECTION_UNSPECIFIED', 'TOP', 'BOTTOM']).annotate({
      description: 'How to use the ranking to select time series that pass through the filter.',
    }),
  ),
  interval: Schema.optionalKey(
    IntervalSchema.annotate({
      description: 'Select the top N streams/time series within this time interval',
    }),
  ),
  numTimeSeries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many time series to allow to pass through the filter.',
    }),
  ),
  rankingMethod: Schema.optionalKey(
    Schema.Literals([
      'METHOD_UNSPECIFIED',
      'METHOD_MEAN',
      'METHOD_MAX',
      'METHOD_MIN',
      'METHOD_SUM',
      'METHOD_LATEST',
    ]).annotate({
      description:
        'ranking_method is applied to each time series independently to produce the value which will be used to compare the time series to other time series.',
    }),
  ),
}).annotate({
  description:
    'Describes a ranking-based time series filter. Each input time series is ranked with an aligner. The filter will allow up to num_time_series time series to pass through it, selecting them based on the relative ranking.For example, if ranking_method is METHOD_MEAN,direction is BOTTOM, and num_time_series is 3, then the 3 times series with the lowest mean values will pass through the filter.',
})

export type PickTimeSeriesFilter = Schema.Schema.Type<typeof PickTimeSeriesFilterSchema>

export const StatisticalTimeSeriesFilterSchema = Schema.Struct({
  numTimeSeries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many time series to output.',
    }),
  ),
  rankingMethod: Schema.optionalKey(
    Schema.Literals(['METHOD_UNSPECIFIED', 'METHOD_CLUSTER_OUTLIER']).annotate({
      description:
        'rankingMethod is applied to a set of time series, and then the produced value for each individual time series is used to compare a given time series to others. These are methods that cannot be applied stream-by-stream, but rather require the full context of a request to evaluate time series.',
    }),
  ),
}).annotate({
  description:
    'A filter that ranks streams based on their statistical relation to other streams in a request. Note: This field is deprecated and completely ignored by the API.',
})

export type StatisticalTimeSeriesFilter = Schema.Schema.Type<
  typeof StatisticalTimeSeriesFilterSchema
>

export const TimeSeriesFilterSchema = Schema.Struct({
  aggregation: Schema.optionalKey(
    AggregationSchema.annotate({
      description:
        'By default, the raw time series data is returned. Use this field to combine multiple time series for different views of the data.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
    }),
  ),
  pickTimeSeriesFilter: Schema.optionalKey(
    PickTimeSeriesFilterSchema.annotate({ description: 'Ranking based time series filter.' }),
  ),
  secondaryAggregation: Schema.optionalKey(
    AggregationSchema.annotate({
      description: 'Apply a second aggregation after aggregation is applied.',
    }),
  ),
  statisticalTimeSeriesFilter: Schema.optionalKey(
    StatisticalTimeSeriesFilterSchema.annotate({
      description:
        'Statistics based time series filter. Note: This field is deprecated and completely ignored by the API.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'A filter that defines a subset of time series data that is displayed in a widget. Time series data is fetched using the ListTimeSeries (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.timeSeries/list) method.',
})

export type TimeSeriesFilter = Schema.Schema.Type<typeof TimeSeriesFilterSchema>

export const RatioPartSchema = Schema.Struct({
  aggregation: Schema.optionalKey(
    AggregationSchema.annotate({
      description:
        'By default, the raw time series data is returned. Use this field to combine multiple time series for different views of the data.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
    }),
  ),
}).annotate({
  description:
    'Describes a query to build the numerator or denominator of a TimeSeriesFilterRatio.',
})

export type RatioPart = Schema.Schema.Type<typeof RatioPartSchema>

export const TimeSeriesFilterRatioSchema = Schema.Struct({
  denominator: Schema.optionalKey(
    RatioPartSchema.annotate({ description: 'The denominator of the ratio.' }),
  ),
  numerator: Schema.optionalKey(
    RatioPartSchema.annotate({ description: 'The numerator of the ratio.' }),
  ),
  pickTimeSeriesFilter: Schema.optionalKey(
    PickTimeSeriesFilterSchema.annotate({ description: 'Ranking based time series filter.' }),
  ),
  secondaryAggregation: Schema.optionalKey(
    AggregationSchema.annotate({
      description: 'Apply a second aggregation after the ratio is computed.',
    }),
  ),
  statisticalTimeSeriesFilter: Schema.optionalKey(
    StatisticalTimeSeriesFilterSchema.annotate({
      description:
        'Statistics based time series filter. Note: This field is deprecated and completely ignored by the API.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'A pair of time series filters that define a ratio computation. The output time series is the pair-wise division of each aligned element from the numerator and denominator time series.',
})

export type TimeSeriesFilterRatio = Schema.Schema.Type<typeof TimeSeriesFilterRatioSchema>

export const TimeSeriesQuerySchema = Schema.Struct({
  opsAnalyticsQuery: Schema.optionalKey(
    OpsAnalyticsQuerySchema.annotate({
      description:
        'Preview: A query used to fetch a time series, category series, or numeric series with SQL. This is a preview feature and may be subject to change before final release.',
    }),
  ),
  outputFullDuration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If set, Cloud Monitoring will treat the full query duration as the alignment period so that there will be only 1 output value.*Note: This could override the configured alignment period except for the cases where a series of data points are expected, like - XyChart - Scorecard's spark chart",
    }),
  ),
  prometheusQuery: Schema.optionalKey(
    Schema.String.annotate({ description: 'A query used to fetch time series with PromQL.' }),
  ),
  timeSeriesFilter: Schema.optionalKey(
    TimeSeriesFilterSchema.annotate({ description: 'Filter parameters to fetch time series.' }),
  ),
  timeSeriesFilterRatio: Schema.optionalKey(
    TimeSeriesFilterRatioSchema.annotate({
      description: 'Parameters to fetch a ratio between two time series filters.',
    }),
  ),
  timeSeriesQueryLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'A query used to fetch time series with MQL.' }),
  ),
  unitOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit of data contained in fetched time series. If non-empty, this unit will override any unit that accompanies fetched data. The format is the same as the unit (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.metricDescriptors) field in MetricDescriptor.',
    }),
  ),
}).annotate({
  description:
    'TimeSeriesQuery collects the set of supported methods for querying time series data from the Stackdriver metrics API.',
})

export type TimeSeriesQuery = Schema.Schema.Type<typeof TimeSeriesQuerySchema>

export const PieChartDataSetSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'A dimension is a structured label, class, or category for a set of measurements in your data.',
    }),
  ),
  measures: Schema.optionalKey(
    Schema.Array(MeasureSchema).annotate({
      description:
        'A measure is a measured value of a property in your data. For example, rainfall in inches, number of units sold, revenue gained, etc.',
    }),
  ),
  minAlignmentPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
    }),
  ),
  sliceNameTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A template for the name of the slice. This name will be displayed in the legend and the tooltip of the pie chart. It replaces the auto-generated names for the slices. For example, if the template is set to ${resource.labels.zone}, the zone's value will be used for the name instead of the default name.",
    }),
  ),
  timeSeriesQuery: Schema.optionalKey(
    TimeSeriesQuerySchema.annotate({
      description:
        'Required. The query for the PieChart. See, google.monitoring.dashboard.v1.TimeSeriesQuery.',
    }),
  ),
}).annotate({ description: 'Groups a time series query definition.' })

export type PieChartDataSet = Schema.Schema.Type<typeof PieChartDataSetSchema>

export const PieChartSchema = Schema.Struct({
  chartType: Schema.optionalKey(
    Schema.Literals(['PIE_CHART_TYPE_UNSPECIFIED', 'PIE', 'DONUT']).annotate({
      description: 'Required. Indicates the visualization type for the PieChart.',
    }),
  ),
  dataSets: Schema.optionalKey(
    Schema.Array(PieChartDataSetSchema).annotate({
      description: "Required. The queries for the chart's data.",
    }),
  ),
  showLabels: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Optional. Indicates whether or not the pie chart should show slices' labels",
    }),
  ),
}).annotate({ description: 'A widget that displays timeseries data as a pie or a donut.' })

export type PieChart = Schema.Schema.Type<typeof PieChartSchema>

export const GaugeViewSchema = Schema.Struct({
  lowerBound: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The lower bound for this gauge chart. The value of the chart should always be greater than or equal to this.',
    }),
  ),
  upperBound: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The upper bound for this gauge chart. The value of the chart should always be less than or equal to this.',
    }),
  ),
}).annotate({
  description:
    "A gauge chart shows where the current value sits within a pre-defined range. The upper and lower bounds should define the possible range of values for the scorecard's query (inclusive).",
})

export type GaugeView = Schema.Schema.Type<typeof GaugeViewSchema>

export const SparkChartViewSchema = Schema.Struct({
  minAlignmentPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The lower bound on data point frequency in the chart implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes it would not make sense to fetch and align data at one minute intervals. This field is optional and exists only as a hint.',
    }),
  ),
  sparkChartType: Schema.optionalKey(
    Schema.Literals(['SPARK_CHART_TYPE_UNSPECIFIED', 'SPARK_LINE', 'SPARK_BAR']).annotate({
      description: 'Required. The type of sparkchart to show in this chartView.',
    }),
  ),
}).annotate({
  description:
    "A sparkChart is a small chart suitable for inclusion in a table-cell or inline in text. This message contains the configuration for a sparkChart to show up on a Scorecard, showing recent trends of the scorecard's timeseries.",
})

export type SparkChartView = Schema.Schema.Type<typeof SparkChartViewSchema>

export const ThresholdSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.Literals(['COLOR_UNSPECIFIED', 'YELLOW', 'RED']).annotate({
      description: 'The state color for this threshold. Color is not allowed in a XyChart.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Literals(['DIRECTION_UNSPECIFIED', 'ABOVE', 'BELOW']).annotate({
      description:
        'The direction for the current threshold. Direction is not allowed in a XyChart.',
    }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'A label for the threshold.' })),
  targetAxis: Schema.optionalKey(
    Schema.Literals(['TARGET_AXIS_UNSPECIFIED', 'Y1', 'Y2']).annotate({
      description:
        'The target axis to use for plotting the threshold. Target axis is not allowed in a Scorecard.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of the threshold. The value should be defined in the native scale of the metric.',
    }),
  ),
}).annotate({ description: 'Defines a threshold for categorizing time series values.' })

export type Threshold = Schema.Schema.Type<typeof ThresholdSchema>

export const ScorecardSchema = Schema.Struct({
  blankView: Schema.optionalKey(
    EmptySchema.annotate({
      description:
        'Will cause the Scorecard to show only the value, with no indicator to its value relative to its thresholds.',
    }),
  ),
  gaugeView: Schema.optionalKey(
    GaugeViewSchema.annotate({ description: 'Will cause the scorecard to show a gauge chart.' }),
  ),
  sparkChartView: Schema.optionalKey(
    SparkChartViewSchema.annotate({
      description: 'Will cause the scorecard to show a spark chart.',
    }),
  ),
  thresholds: Schema.optionalKey(
    Schema.Array(ThresholdSchema).annotate({
      description:
        "The thresholds used to determine the state of the scorecard given the time series' current value. For an actual value x, the scorecard is in a danger state if x is less than or equal to a danger threshold that triggers below, or greater than or equal to a danger threshold that triggers above. Similarly, if x is above/below a warning threshold that triggers above/below, then the scorecard is in a warning state - unless x also puts it in a danger state. (Danger trumps warning.)As an example, consider a scorecard with the following four thresholds: { value: 90, category: 'DANGER', trigger: 'ABOVE', }, { value: 70, category: 'WARNING', trigger: 'ABOVE', }, { value: 10, category: 'DANGER', trigger: 'BELOW', }, { value: 20, category: 'WARNING', trigger: 'BELOW', } Then: values less than or equal to 10 would put the scorecard in a DANGER state, values greater than 10 but less than or equal to 20 a WARNING state, values strictly between 20 and 70 an OK state, values greater than or equal to 70 but less than 90 a WARNING state, and values greater than or equal to 90 a DANGER state.",
    }),
  ),
  timeSeriesQuery: Schema.optionalKey(
    TimeSeriesQuerySchema.annotate({
      description:
        'Required. Fields for querying time series data from the Stackdriver metrics API.',
    }),
  ),
}).annotate({
  description:
    'A widget showing the latest value of a metric, and how this value relates to one or more thresholds.',
})

export type Scorecard = Schema.Schema.Type<typeof ScorecardSchema>

export const SectionHeaderSchema = Schema.Struct({
  dividerBelow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to insert a divider below the section in the table of contents',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subtitle of the section' }),
  ),
}).annotate({
  description:
    'A widget that defines a new section header. Sections populate a table of contents and allow easier navigation of long-form content.',
})

export type SectionHeader = Schema.Schema.Type<typeof SectionHeaderSchema>

export const SingleViewGroupSchema = Schema.Struct({}).annotate({
  description:
    'A widget that groups the other widgets by using a dropdown menu. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
})

export type SingleViewGroup = Schema.Schema.Type<typeof SingleViewGroupSchema>

export const TextStyleSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The background color as a hex string. "#RRGGBB" or "#RGB"',
    }),
  ),
  fontSize: Schema.optionalKey(
    Schema.Literals([
      'FONT_SIZE_UNSPECIFIED',
      'FS_EXTRA_SMALL',
      'FS_SMALL',
      'FS_MEDIUM',
      'FS_LARGE',
      'FS_EXTRA_LARGE',
    ]).annotate({
      description:
        'Font sizes for both the title and content. The title will still be larger relative to the content.',
    }),
  ),
  horizontalAlignment: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'H_LEFT', 'H_CENTER', 'H_RIGHT']).annotate(
      { description: 'The horizontal alignment of both the title and content' },
    ),
  ),
  padding: Schema.optionalKey(
    Schema.Literals([
      'PADDING_SIZE_UNSPECIFIED',
      'P_EXTRA_SMALL',
      'P_SMALL',
      'P_MEDIUM',
      'P_LARGE',
      'P_EXTRA_LARGE',
    ]).annotate({ description: 'The amount of padding around the widget' }),
  ),
  pointerLocation: Schema.optionalKey(
    Schema.Literals([
      'POINTER_LOCATION_UNSPECIFIED',
      'PL_TOP',
      'PL_RIGHT',
      'PL_BOTTOM',
      'PL_LEFT',
      'PL_TOP_LEFT',
      'PL_TOP_RIGHT',
      'PL_RIGHT_TOP',
      'PL_RIGHT_BOTTOM',
      'PL_BOTTOM_RIGHT',
      'PL_BOTTOM_LEFT',
      'PL_LEFT_BOTTOM',
      'PL_LEFT_TOP',
    ]).annotate({
      description: 'The pointer location for this widget (also sometimes called a "tail")',
    }),
  ),
  textColor: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text color as a hex string. "#RRGGBB" or "#RGB"' }),
  ),
  verticalAlignment: Schema.optionalKey(
    Schema.Literals(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'V_TOP', 'V_CENTER', 'V_BOTTOM']).annotate({
      description: 'The vertical alignment of both the title and content',
    }),
  ),
}).annotate({ description: 'Properties that determine how the title and content are styled' })

export type TextStyle = Schema.Schema.Type<typeof TextStyleSchema>

export const TextSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text content to be displayed.' }),
  ),
  format: Schema.optionalKey(
    Schema.Literals(['FORMAT_UNSPECIFIED', 'MARKDOWN', 'RAW']).annotate({
      description: 'How the text content is formatted.',
    }),
  ),
  style: Schema.optionalKey(TextStyleSchema.annotate({ description: 'How the text is styled' })),
}).annotate({ description: 'A widget that displays textual content.' })

export type Text = Schema.Schema.Type<typeof TextSchema>

export const ColumnSettingsSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The id of the column.' }),
  ),
  visible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Required. Whether the column should be visible on page load.',
    }),
  ),
}).annotate({ description: "The persistent settings for a table's columns." })

export type ColumnSettings = Schema.Schema.Type<typeof ColumnSettingsSchema>

export const TableDisplayOptionsSchema = Schema.Struct({
  shownColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. This field is unused and has been replaced by TimeSeriesTable.column_settings',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'Table display options that can be reused.' })

export type TableDisplayOptions = Schema.Schema.Type<typeof TableDisplayOptionsSchema>

export const TableDataSetSchema = Schema.Struct({
  minAlignmentPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
    }),
  ),
  tableDisplayOptions: Schema.optionalKey(
    TableDisplayOptionsSchema.annotate({
      description: 'Optional. Table display options for configuring how the table is rendered.',
    }),
  ),
  tableTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label\'s value i.e. "${resource.labels.project_id}."',
    }),
  ),
  timeSeriesQuery: Schema.optionalKey(
    TimeSeriesQuerySchema.annotate({
      description:
        'Required. Fields for querying time series data from the Stackdriver metrics API.',
    }),
  ),
}).annotate({ description: 'Groups a time series query definition with table options.' })

export type TableDataSet = Schema.Schema.Type<typeof TableDataSetSchema>

export const TimeSeriesTableSchema = Schema.Struct({
  columnSettings: Schema.optionalKey(
    Schema.Array(ColumnSettingsSchema).annotate({
      description: 'Optional. The list of the persistent column settings for the table.',
    }),
  ),
  dataSets: Schema.optionalKey(
    Schema.Array(TableDataSetSchema).annotate({
      description: 'Required. The data displayed in this table.',
    }),
  ),
  metricVisualization: Schema.optionalKey(
    Schema.Literals(['METRIC_VISUALIZATION_UNSPECIFIED', 'NUMBER', 'BAR']).annotate({
      description: 'Optional. Store rendering strategy',
    }),
  ),
}).annotate({ description: 'A table that displays time series data.' })

export type TimeSeriesTable = Schema.Schema.Type<typeof TimeSeriesTableSchema>

export const DataSetSchema = Schema.Struct({
  breakdowns: Schema.optionalKey(
    Schema.Array(BreakdownSchema).annotate({
      description: 'Optional. The collection of breakdowns to be applied to the dataset.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description: 'Optional. A collection of dimension columns.',
    }),
  ),
  legendTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label's value.",
    }),
  ),
  measures: Schema.optionalKey(
    Schema.Array(MeasureSchema).annotate({ description: 'Optional. A collection of measures.' }),
  ),
  minAlignmentPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
    }),
  ),
  plotType: Schema.optionalKey(
    Schema.Literals([
      'PLOT_TYPE_UNSPECIFIED',
      'LINE',
      'STACKED_AREA',
      'STACKED_BAR',
      'HEATMAP',
    ]).annotate({ description: 'How this data should be plotted on the chart.' }),
  ),
  targetAxis: Schema.optionalKey(
    Schema.Literals(['TARGET_AXIS_UNSPECIFIED', 'Y1', 'Y2']).annotate({
      description: 'Optional. The target axis to use for plotting the metric.',
    }),
  ),
  timeSeriesQuery: Schema.optionalKey(
    TimeSeriesQuerySchema.annotate({
      description:
        'Required. Fields for querying time series data from the Stackdriver metrics API.',
    }),
  ),
}).annotate({ description: 'Groups a time series query definition with charting options.' })

export type DataSet = Schema.Schema.Type<typeof DataSetSchema>

export const XyChartSchema = Schema.Struct({
  chartOptions: Schema.optionalKey(
    ChartOptionsSchema.annotate({ description: 'Display options for the chart.' }),
  ),
  dataSets: Schema.optionalKey(
    Schema.Array(DataSetSchema).annotate({
      description: 'Required. The data displayed in this chart.',
    }),
  ),
  thresholds: Schema.optionalKey(
    Schema.Array(ThresholdSchema).annotate({
      description: 'Threshold lines drawn horizontally across the chart.',
    }),
  ),
  timeshiftDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration used to display a comparison chart. A comparison chart simultaneously shows values from two similar-length time periods (e.g., week-over-week metrics). The duration must be positive, and it can only be applied to charts with data sets of LINE plot type.',
    }),
  ),
  xAxis: Schema.optionalKey(
    AxisSchema.annotate({ description: 'The properties applied to the x-axis.' }),
  ),
  y2Axis: Schema.optionalKey(
    AxisSchema.annotate({ description: 'The properties applied to the y2-axis.' }),
  ),
  yAxis: Schema.optionalKey(
    AxisSchema.annotate({ description: 'The properties applied to the y-axis.' }),
  ),
}).annotate({ description: 'A chart that displays data on a 2D (X and Y axes) plane.' })

export type XyChart = Schema.Schema.Type<typeof XyChartSchema>

export const WidgetSchema = Schema.Struct({
  alertChart: Schema.optionalKey(
    AlertChartSchema.annotate({ description: 'A chart of alert policy data.' }),
  ),
  blank: Schema.optionalKey(EmptySchema.annotate({ description: 'A blank space.' })),
  collapsibleGroup: Schema.optionalKey(
    CollapsibleGroupSchema.annotate({
      description:
        'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
    }),
  ),
  errorReportingPanel: Schema.optionalKey(
    ErrorReportingPanelSchema.annotate({
      description: 'A widget that displays a list of error groups.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The widget id. Ids may be made up of alphanumerics, dashes and underscores. Widget ids are optional.',
    }),
  ),
  incidentList: Schema.optionalKey(
    IncidentListSchema.annotate({ description: 'A widget that shows list of incidents.' }),
  ),
  logsPanel: Schema.optionalKey(
    LogsPanelSchema.annotate({ description: 'A widget that shows a stream of logs.' }),
  ),
  pieChart: Schema.optionalKey(
    PieChartSchema.annotate({
      description: 'A widget that displays timeseries data as a pie chart.',
    }),
  ),
  scorecard: Schema.optionalKey(
    ScorecardSchema.annotate({ description: 'A scorecard summarizing time series data.' }),
  ),
  sectionHeader: Schema.optionalKey(
    SectionHeaderSchema.annotate({
      description: 'A widget that defines a section header for easier navigation of the dashboard.',
    }),
  ),
  singleViewGroup: Schema.optionalKey(
    SingleViewGroupSchema.annotate({
      description: 'A widget that groups the other widgets by using a dropdown menu.',
    }),
  ),
  text: Schema.optionalKey(
    TextSchema.annotate({ description: 'A raw string or markdown displaying textual content.' }),
  ),
  timeSeriesTable: Schema.optionalKey(
    TimeSeriesTableSchema.annotate({
      description: 'A widget that displays time series data in a tabular format.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The title of the widget.' }),
  ),
  xyChart: Schema.optionalKey(
    XyChartSchema.annotate({ description: 'A chart of time series data.' }),
  ),
}).annotate({
  description:
    'Widget contains a single dashboard component and configuration of how to present the component in the dashboard.',
})

export type Widget = Schema.Schema.Type<typeof WidgetSchema>

export const ColumnSchema = Schema.Struct({
  weight: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative weight of this column. The column weight is used to adjust the width of columns on the screen (relative to peers). Greater the weight, greater the width of the column on the screen. If omitted, a value of 1 is used while rendering.',
    }),
  ),
  widgets: Schema.optionalKey(
    Schema.Array(WidgetSchema).annotate({
      description: 'The display widgets arranged vertically in this column.',
    }),
  ),
}).annotate({ description: 'Defines the layout properties and content for a column.' })

export type Column = Schema.Schema.Type<typeof ColumnSchema>

export const ColumnLayoutSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(ColumnSchema).annotate({ description: 'The columns of content to display.' }),
  ),
}).annotate({
  description:
    'A simplified layout that divides the available space into vertical columns and arranges a set of widgets vertically in each column.',
})

export type ColumnLayout = Schema.Schema.Type<typeof ColumnLayoutSchema>

export const DashboardFilterSchema = Schema.Struct({
  filterType: Schema.optionalKey(
    Schema.Literals([
      'FILTER_TYPE_UNSPECIFIED',
      'RESOURCE_LABEL',
      'METRIC_LABEL',
      'USER_METADATA_LABEL',
      'SYSTEM_METADATA_LABEL',
      'GROUP',
    ]).annotate({ description: 'The specified filter type' }),
  ),
  labelKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The key for the label' }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'A variable-length string value.' }),
  ),
  templateVariable: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The placeholder text that can be referenced in a filter string or MQL query. If omitted, the dashboard filter will be applied to all relevant widgets in the dashboard.',
    }),
  ),
}).annotate({ description: 'A filter to reduce the amount of data charted in relevant widgets.' })

export type DashboardFilter = Schema.Schema.Type<typeof DashboardFilterSchema>

export const GridLayoutSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of columns into which the view's width is divided. If omitted or set to zero, a system default will be used while rendering.",
    }),
  ),
  widgets: Schema.optionalKey(
    Schema.Array(WidgetSchema).annotate({
      description: 'The informational elements that are arranged into the columns row-first.',
    }),
  ),
}).annotate({
  description:
    'A basic layout divides the available space into vertical columns of equal width and arranges a list of widgets using a row-first strategy.',
})

export type GridLayout = Schema.Schema.Type<typeof GridLayoutSchema>

export const TileSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The height of the tile, measured in grid blocks. Tiles must have a minimum height of 1.',
    }),
  ),
  widget: Schema.optionalKey(
    WidgetSchema.annotate({
      description: 'The informational widget contained in the tile. For example an XyChart.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The width of the tile, measured in grid blocks. Tiles must have a minimum width of 1.',
    }),
  ),
  xPos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-indexed position of the tile in grid blocks relative to the left edge of the grid. Tiles must be contained within the specified number of columns. x_pos cannot be negative.',
    }),
  ),
  yPos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-indexed position of the tile in grid blocks relative to the top edge of the grid. y_pos cannot be negative.',
    }),
  ),
}).annotate({
  description: 'A single tile in the mosaic. The placement and size of the tile are configurable.',
})

export type Tile = Schema.Schema.Type<typeof TileSchema>

export const MosaicLayoutSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of columns in the mosaic grid. The number of columns must be between 1 and 12, inclusive.',
    }),
  ),
  tiles: Schema.optionalKey(
    Schema.Array(TileSchema).annotate({ description: 'The tiles to display.' }),
  ),
}).annotate({
  description:
    'A mosaic layout divides the available space into a grid of blocks, and overlays the grid with tiles. Unlike GridLayout, tiles may span multiple grid blocks and can be placed at arbitrary locations in the grid.',
})

export type MosaicLayout = Schema.Schema.Type<typeof MosaicLayoutSchema>

export const RowSchema = Schema.Struct({
  weight: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative weight of this row. The row weight is used to adjust the height of rows on the screen (relative to peers). Greater the weight, greater the height of the row on the screen. If omitted, a value of 1 is used while rendering.',
    }),
  ),
  widgets: Schema.optionalKey(
    Schema.Array(WidgetSchema).annotate({
      description: 'The display widgets arranged horizontally in this row.',
    }),
  ),
}).annotate({ description: 'Defines the layout properties and content for a row.' })

export type Row = Schema.Schema.Type<typeof RowSchema>

export const RowLayoutSchema = Schema.Struct({
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({ description: 'The rows of content to display.' }),
  ),
}).annotate({
  description:
    'A simplified layout that divides the available space into rows and arranges a set of widgets horizontally in each row.',
})

export type RowLayout = Schema.Schema.Type<typeof RowLayoutSchema>

export const DashboardSchema = Schema.Struct({
  columnLayout: Schema.optionalKey(
    ColumnLayoutSchema.annotate({
      description:
        'The content is divided into equally spaced columns and the widgets are arranged vertically.',
    }),
  ),
  dashboardFilters: Schema.optionalKey(
    Schema.Array(DashboardFilterSchema).annotate({
      description: 'Filters to reduce the amount of data charted based on the filter criteria.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The mutable, human-readable name.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
    }),
  ),
  gridLayout: Schema.optionalKey(
    GridLayoutSchema.annotate({
      description:
        'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels applied to the dashboard',
    }),
  ),
  mosaicLayout: Schema.optionalKey(
    MosaicLayoutSchema.annotate({
      description:
        'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier. The resource name of the dashboard.' }),
  ),
  rowLayout: Schema.optionalKey(
    RowLayoutSchema.annotate({
      description:
        'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
    }),
  ),
}).annotate({
  description:
    'A Google Stackdriver dashboard. Dashboards define the content and layout of pages in the Stackdriver web application.',
})

export type Dashboard = Schema.Schema.Type<typeof DashboardSchema>

export const DroppedLabelsSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map from label to its value, for all labels dropped in any aggregation.',
    }),
  ),
}).annotate({
  description:
    'A set of (label, value) pairs that were removed from a Distribution time series during aggregation and then added as an attachment to a Distribution.Exemplar.The full label set for the exemplars is constructed by using the dropped pairs in combination with the label values that remain on the aggregated Distribution time series. The constructed full label set can be used to identify the specific entity, such as the instance or job, which might be contributing to a long-tail. However, with dropped labels, the storage requirements are reduced because only the aggregated distribution values for a large group of time series are stored.Note that there are no guarantees on ordering of the labels from exemplar-to-exemplar and from distribution-to-distribution in the same stream, and there may be duplicates. It is up to clients to resolve any ambiguities.',
})

export type DroppedLabels = Schema.Schema.Type<typeof DroppedLabelsSchema>

export const OptionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The option\'s name. For protobuf built-in options (options defined in descriptor.proto), this is the short name. For example, "map_entry". For custom options, it should be the fully-qualified name. For example, "google.api.http".',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        "The option's value packed in an Any message. If the value is a primitive, the corresponding wrapper type defined in google/protobuf/wrappers.proto should be used. If the value is an enum, it should be stored as an int32 value using the google.protobuf.Int32Value type.",
    }),
  ),
}).annotate({
  description:
    'A protocol buffer option, which can be attached to a message, field, enumeration, etc.',
})

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const FieldSchema = Schema.Struct({
  cardinality: Schema.optionalKey(
    Schema.Literals([
      'CARDINALITY_UNKNOWN',
      'CARDINALITY_OPTIONAL',
      'CARDINALITY_REQUIRED',
      'CARDINALITY_REPEATED',
    ]).annotate({ description: 'The field cardinality.' }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The string value of the default value of this field. Proto2 syntax only.',
    }),
  ),
  jsonName: Schema.optionalKey(Schema.String.annotate({ description: 'The field JSON name.' })),
  kind: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNKNOWN',
      'TYPE_DOUBLE',
      'TYPE_FLOAT',
      'TYPE_INT64',
      'TYPE_UINT64',
      'TYPE_INT32',
      'TYPE_FIXED64',
      'TYPE_FIXED32',
      'TYPE_BOOL',
      'TYPE_STRING',
      'TYPE_GROUP',
      'TYPE_MESSAGE',
      'TYPE_BYTES',
      'TYPE_UINT32',
      'TYPE_ENUM',
      'TYPE_SFIXED32',
      'TYPE_SFIXED64',
      'TYPE_SINT32',
      'TYPE_SINT64',
    ]).annotate({ description: 'The field type.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The field name.' })),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The field number.' }),
  ),
  oneofIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the field type in Type.oneofs, for message or enumeration types. The first type has index 1; zero means the type is not in the list.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionSchema).annotate({ description: 'The protocol buffer options.' }),
  ),
  packed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use alternative packed wire representation.',
    }),
  ),
  typeUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field type URL, without the scheme, for message or enumeration types. Example: "type.googleapis.com/google.protobuf.Timestamp".',
    }),
  ),
}).annotate({ description: 'A single field of a message type.' })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const HttpBodySchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP Content-Type header value specifying the content type of the body.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Application specific response metadata. Must be set in the first response for streaming APIs.',
    }),
  ),
}).annotate({
  description:
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page.This message can be used both in streaming and non-streaming API methods in the request as well as the response.It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body.Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
})

export type HttpBody = Schema.Schema.Type<typeof HttpBodySchema>

export const ListDashboardsResponseSchema = Schema.Struct({
  dashboards: Schema.optionalKey(
    Schema.Array(DashboardSchema).annotate({ description: 'The list of requested dashboards.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more results than have been returned, then this field is set to a non-empty value. To see the additional results, use that value as page_token in the next call to this method.',
    }),
  ),
}).annotate({ description: 'The ListDashboards request.' })

export type ListDashboardsResponse = Schema.Schema.Type<typeof ListDashboardsResponseSchema>

export const MonitoredProjectSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when this MonitoredProject was created.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
    }),
  ),
}).annotate({
  description:
    'A project being monitored (https://cloud.google.com/monitoring/settings/multiple-projects#create-multi) by a Metrics Scope.',
})

export type MonitoredProject = Schema.Schema.Type<typeof MonitoredProjectSchema>

export const MetricsScopeSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when this Metrics Scope was created.',
      readOnly: true,
    }),
  ),
  monitoredProjects: Schema.optionalKey(
    Schema.Array(MonitoredProjectSchema).annotate({
      description: 'Output only. The list of projects monitored by this Metrics Scope.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the Monitoring Metrics Scope. On input, the resource name can be specified with the scoping project ID or number. On output, the resource name is specified with the scoping project number. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when this Metrics Scope record was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a Metrics Scope (https://cloud.google.com/monitoring/settings#concept-scope) in Cloud Monitoring, which specifies one or more Google projects and zero or more AWS accounts to monitor together.',
})

export type MetricsScope = Schema.Schema.Type<typeof MetricsScopeSchema>

export const ListMetricsScopesByMonitoredProjectResponseSchema = Schema.Struct({
  metricsScopes: Schema.optionalKey(
    Schema.Array(MetricsScopeSchema).annotate({
      description:
        'A set of all metrics scopes that the specified monitored project has been added to.',
    }),
  ),
}).annotate({ description: 'Response for the ListMetricsScopesByMonitoredProject method.' })

export type ListMetricsScopesByMonitoredProjectResponse = Schema.Schema.Type<
  typeof ListMetricsScopesByMonitoredProjectResponseSchema
>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal, successful response of the operation. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the batch request was received.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']).annotate({
      description: 'Current state of the batch operation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation result was last updated.' }),
  ),
}).annotate({
  description: 'Contains metadata for longrunning operation for the edit Metrics Scope endpoints.',
})

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const QueryExemplarsRequestSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
}).annotate({
  description:
    'QueryExemplarsRequest holds all parameters of the Prometheus upstream API for querying exemplars.',
})

export type QueryExemplarsRequest = Schema.Schema.Type<typeof QueryExemplarsRequestSchema>

export const QueryInstantRequestSchema = Schema.Struct({
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
    }),
  ),
}).annotate({
  description:
    'QueryInstantRequest holds all parameters of the Prometheus upstream instant query API plus GCM specific parameters.',
})

export type QueryInstantRequest = Schema.Schema.Type<typeof QueryInstantRequestSchema>

export const QueryLabelsRequestSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
  match: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
}).annotate({
  description:
    'QueryLabelsRequest holds all parameters of the Prometheus upstream API for returning a list of label names.',
})

export type QueryLabelsRequest = Schema.Schema.Type<typeof QueryLabelsRequestSchema>

export const QueryRangeRequestSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
  step: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
    }),
  ),
}).annotate({
  description:
    'QueryRangeRequest holds all parameters of the Prometheus upstream range query API plus GCM specific parameters.',
})

export type QueryRangeRequest = Schema.Schema.Type<typeof QueryRangeRequestSchema>

export const QuerySeriesRequestSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
    }),
  ),
}).annotate({
  description:
    'QuerySeries holds all parameters of the Prometheus upstream API for querying series.',
})

export type QuerySeriesRequest = Schema.Schema.Type<typeof QuerySeriesRequestSchema>

export const SourceContextSchema = Schema.Struct({
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path-qualified name of the .proto file that contained the associated protobuf element. For example: "google/protobuf/source_context.proto".',
    }),
  ),
}).annotate({
  description:
    'SourceContext represents information about the source of a protobuf element, like the file in which it is defined.',
})

export type SourceContext = Schema.Schema.Type<typeof SourceContextSchema>

export const SpanContextSchema = Schema.Struct({
  spanName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the span. The format is: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] [TRACE_ID] is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array.[SPAN_ID] is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array.',
    }),
  ),
}).annotate({
  description:
    'The context of a span. This is attached to an Exemplar in Distribution values during aggregation.It contains the name of a span with format: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] ',
})

export type SpanContext = Schema.Schema.Type<typeof SpanContextSchema>

export const TypeSchema = Schema.Struct({
  edition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source edition string, only valid when syntax is SYNTAX_EDITIONS.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(FieldSchema).annotate({ description: 'The list of fields.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The fully qualified message name.' }),
  ),
  oneofs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of types appearing in oneof definitions in this type.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionSchema).annotate({ description: 'The protocol buffer options.' }),
  ),
  sourceContext: Schema.optionalKey(
    SourceContextSchema.annotate({ description: 'The source context.' }),
  ),
  syntax: Schema.optionalKey(
    Schema.Literals(['SYNTAX_PROTO2', 'SYNTAX_PROTO3', 'SYNTAX_EDITIONS']).annotate({
      description: 'The source syntax.',
    }),
  ),
}).annotate({ description: 'A protocol buffer message type.' })

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/monitoring':
          'View and write monitoring data for all of your Google and third-party Cloud and API projects',
        'https://www.googleapis.com/auth/monitoring.read':
          'View monitoring data for all of your Google Cloud and third-party projects',
        'https://www.googleapis.com/auth/monitoring.write':
          'Publish metric data to your Google Cloud projects',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/monitoring':
          'View and write monitoring data for all of your Google and third-party Cloud and API projects',
        'https://www.googleapis.com/auth/monitoring.read':
          'View monitoring data for all of your Google Cloud and third-party projects',
        'https://www.googleapis.com/auth/monitoring.write':
          'Publish metric data to your Google Cloud projects',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        monitoredResourceContainer: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListMetricsScopesByMonitoredProjectResponseSchema),
  })

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DashboardSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DashboardSchema),
  response: Schema.toStandardSchemaV1(DashboardSchema),
})

export const getV1NameLocationLocationPrometheusApiV1LabelLabelValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, location: Schema.String, label: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      end: Schema.optionalKey(Schema.String),
      match: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1NameLocationLocationPrometheusApiV1LabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryLabelsRequestSchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1NameLocationLocationPrometheusApiV1MetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      metric: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1NameLocationLocationPrometheusApiV1QueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryInstantRequestSchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1NameLocationLocationPrometheusApiV1QueryExemplarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryExemplarsRequestSchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1NameLocationLocationPrometheusApiV1QueryRangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryRangeRequestSchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1NameLocationLocationPrometheusApiV1SeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuerySeriesRequestSchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1ParentDashboardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDashboardsResponseSchema),
})

export const postV1ParentDashboardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DashboardSchema),
  response: Schema.toStandardSchemaV1(DashboardSchema),
})

export const postV1ParentProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(MonitoredProjectSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
