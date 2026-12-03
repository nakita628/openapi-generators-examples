import { t } from 'elysia'

export const AggregationSchema = t.Object(
  {
    alignmentPeriod: t.Optional(
      t.String({
        description:
          'The alignment_period specifies a time interval, in seconds, that is used to divide the data in all the time series into consistent blocks of time. This will be done before the per-series aligner can be applied to the data.The value must be at least 60 seconds. If a per-series aligner other than ALIGN_NONE is specified, this field is required or an error is returned. If no per-series aligner is specified, or the aligner ALIGN_NONE is specified, then this field is ignored.The maximum value of the alignment_period is 2 years, or 104 weeks.',
      }),
    ),
    crossSeriesReducer: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The reduction operation to be used to combine time series into a single time series, where the value of each data point in the resulting series is a function of all the already aligned values in the input time series.Not all reducer operations can be applied to all time series. The valid choices depend on the metric_kind and the value_type of the original time series. Reduction can yield a time series with a different metric_kind or value_type than the input time series.Time series data must first be aligned (see per_series_aligner) in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified, and must not be ALIGN_NONE. An alignment_period must also be specified; otherwise, an error is returned.',
          default: undefined,
        },
      ),
    ),
    groupByFields: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of fields to preserve when cross_series_reducer is specified. The group_by_fields determine how the time series are partitioned into subsets prior to applying the aggregation operation. Each subset contains time series that have the same value for each of the grouping fields. Each individual time series is a member of exactly one subset. The cross_series_reducer is applied to each subset of time series. It is not possible to reduce across different resource types, so this field implicitly contains resource.type. Fields not specified in group_by_fields are aggregated away. If group_by_fields is not specified and all the time series have the same resource type, then the time series are aggregated into a single output time series. If cross_series_reducer is not defined, this field is ignored.',
      }),
    ),
    perSeriesAligner: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'An Aligner describes how to bring the data points in a single time series into temporal alignment. Except for ALIGN_NONE, all alignments cause all the data points in an alignment_period to be mathematically grouped together, resulting in a single data point for each alignment_period with end timestamp at the end of the period.Not all alignment operations may be applied to all time series. The valid choices depend on the metric_kind and value_type of the original time series. Alignment can change the metric_kind or the value_type of the time series.Time series data must be aligned in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified and not equal to ALIGN_NONE and alignment_period must be specified; otherwise, an error is returned.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Describes how to combine multiple time series to provide a different view of the data. Aggregation of time series is done in two steps. First, each time series in the set is aligned to the same time interval boundaries, then the set of time series is optionally reduced in number.Alignment consists of applying the per_series_aligner operation to each time series after its data has been divided into regular alignment_period time intervals. This process takes all of the data points in an alignment period, applies a mathematical transformation such as averaging, minimum, maximum, delta, etc., and converts them into a single data point per period.Reduction is when the aligned and transformed time series can optionally be combined, reducing the number of time series through similar mathematical transformations. Reduction involves applying a cross_series_reducer to all the time series, optionally sorting the time series into subsets with group_by_fields, and applying the reducer to each subset.The raw time series data can contain a huge amount of information from multiple sources. Alignment and reduction transforms this mass of data into a more manageable and representative collection of data, for example "the 95% latency across the average of all tasks in a cluster". This representative data can be more easily graphed and comprehended, and the individual time series data is still available for later drilldown. For more details, see Filtering and aggregation (https://cloud.google.com/monitoring/api/v3/aggregation).',
  },
)

export const ParameterSchema = t.Object(
  {
    doubleValue: t.Optional(
      t.Number({ format: 'double', description: 'A floating-point parameter value.' }),
    ),
    intValue: t.Optional(t.String({ description: 'An integer parameter value.' })),
  },
  {
    description:
      'Preview: Parameter value applied to the aggregation function. This is a preview feature and may be subject to change before final release.',
  },
)

export const AggregationFunctionSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(ParameterSchema, {
        description:
          'Optional. Parameters applied to the aggregation function. Only used for functions that require them.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The type of aggregation function, must be one of the following: "none" - no function. "percentile" - APPROX_QUANTILES() - 1 parameter numeric value "average" - AVG() "count" - COUNT() "count-distinct" - COUNT(DISTINCT) "count-distinct-approx" - APPROX_COUNT_DISTINCT() "max" - MAX() "min" - MIN() "sum" - SUM()',
      }),
    ),
  },
  {
    description:
      'Preview: An identifier for an aggregation function. Aggregation functions are SQL functions that group or transform data from multiple points to a single point. This is a preview feature and may be subject to change before final release.',
  },
)

export const AlertChartSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the alert policy. The format is: projects/[PROJECT_ID_OR_NUMBER]/alertPolicies/[ALERT_POLICY_ID] ',
      }),
    ),
  },
  { description: 'A chart that displays alert policy data.' },
)

export const AxisSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'The label of the axis.' })),
    scale: t.Optional(
      t.UnionEnum(['SCALE_UNSPECIFIED', 'LINEAR', 'LOG10'], {
        description: 'The axis scale. By default, a linear scale is used.',
        default: undefined,
      }),
    ),
  },
  { description: 'A chart axis.' },
)

export const BreakdownSchema = t.Object(
  {
    aggregationFunction: t.Optional(AggregationFunctionSchema),
    column: t.Optional(
      t.String({
        description:
          'Required. The name of the column in the dataset containing the breakdown values.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. A limit to the number of breakdowns. If set to zero then all possible breakdowns are applied. The list of breakdowns is dependent on the value of the sort_order field.',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(
        [
          'SORT_ORDER_UNSPECIFIED',
          'SORT_ORDER_NONE',
          'SORT_ORDER_ASCENDING',
          'SORT_ORDER_DESCENDING',
        ],
        {
          description: 'Required. The sort order is applied to the values of the breakdown column.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Preview: A breakdown is an aggregation applied to the measures over a specified column. A breakdown can result in multiple series across a category for the provided measure. This is a preview feature and may be subject to change before final release.',
  },
)

export const ChartOptionsSchema = t.Object(
  {
    displayHorizontal: t.Optional(
      t.Boolean({
        description:
          'Preview: Configures whether the charted values are shown on the horizontal or vertical axis. By default, values are represented the vertical axis. This is a preview feature and may be subject to change before final release.',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'COLOR', 'X_RAY', 'STATS'], {
        description: 'The chart mode.',
        default: undefined,
      }),
    ),
  },
  { description: 'Options to control visual rendering of a chart.' },
)

export const CollapsibleGroupSchema = t.Object(
  {
    collapsed: t.Optional(
      t.Boolean({ description: 'The collapsed state of the widget on first page load.' }),
    ),
  },
  {
    description:
      'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export const ErrorReportingPanelSchema = t.Object(
  {
    projectNames: t.Optional(
      t.Array(t.String(), {
        description:
          'The resource name of the Google Cloud Platform project. Written as projects/{projectID} or projects/{projectNumber}, where {projectID} and {projectNumber} can be found in the Google Cloud console (https://support.google.com/cloud/answer/6158840).Examples: projects/my-project-123, projects/5551234.',
      }),
    ),
    services: t.Optional(
      t.Array(t.String(), {
        description:
          'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to version, which can be changed whenever new code is deployed.Contains the service name for error reports extracted from Google App Engine logs or default if the App Engine default service is used.',
      }),
    ),
    versions: t.Optional(
      t.Array(t.String(), {
        description:
          'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
      }),
    ),
  },
  { description: 'A widget that displays a list of error groups.' },
)

export const MonitoredResourceSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Required. Values for all of the labels listed in the associated monitored resource descriptor. For example, Compute Engine VM instances use the labels "project_id", "instance_id", and "zone".',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The monitored resource type. This field must match the type field of a MonitoredResourceDescriptor object. For example, the type of a Compute Engine VM instance is gce_instance. For a list of types, see Monitoring resource types (https://cloud.google.com/monitoring/api/resources) and Logging resource types (https://cloud.google.com/logging/docs/api/v2/resource-list).',
      }),
    ),
  },
  {
    description:
      'An object representing a resource that can be used for monitoring, logging, billing, or other purposes. Examples include virtual machine instances, databases, and storage devices such as disks. The type field identifies a MonitoredResourceDescriptor object that describes the resource\'s schema. Information in the labels field identifies the actual resource and its attributes according to the schema. For example, a particular Compute Engine VM instance could be represented by the following object, because the MonitoredResourceDescriptor for "gce_instance" has labels "project_id", "instance_id" and "zone": { "type": "gce_instance", "labels": { "project_id": "my-project", "instance_id": "12345678901234", "zone": "us-central1-a" }} ',
  },
)

export const IncidentListSchema = t.Object(
  {
    monitoredResources: t.Optional(
      t.Array(MonitoredResourceSchema, {
        description:
          "Optional. The monitored resource for which incidents are listed. The resource doesn't need to be fully specified. That is, you can specify the resource type but not the values of the resource labels. The resource type and labels are used for filtering.",
      }),
    ),
    policyNames: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. A list of alert policy names to filter the incident list by. Don't include the project ID prefix in the policy name. For example, use alertPolicies/utilization.",
      }),
    ),
  },
  { description: 'A widget that displays a list of incidents' },
)

export const LogsPanelSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'A filter that chooses which log entries to return. See Advanced Logs Queries (https://cloud.google.com/logging/docs/view/advanced-queries). Only log entries that match the filter are returned. An empty filter matches all log entries.',
      }),
    ),
    resourceNames: t.Optional(
      t.Array(t.String(), {
        description:
          'The names of logging resources to collect logs for. Currently only projects are supported. If empty, the widget will default to the host project.',
      }),
    ),
  },
  { description: 'A widget that displays a stream of log.' },
)

export const DimensionSchema = t.Object(
  {
    column: t.Optional(
      t.String({
        description:
          'Required. The name of the column in the source SQL query that is used to chart the dimension.',
      }),
    ),
    columnType: t.Optional(
      t.String({
        description:
          'Optional. The type of the dimension column. This is relevant only if one of the bin_size fields is set. If it is empty, the type TIMESTAMP or INT64 will be assumed based on which bin_size field is set. If populated, this should be set to one of the following types: DATE, TIME, DATETIME, TIMESTAMP, BIGNUMERIC, INT64, NUMERIC, FLOAT64.',
      }),
    ),
    floatBinSize: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. float_bin_size is used when the column type used for a dimension is a floating point numeric column.',
      }),
    ),
    maxBinCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A limit to the number of bins generated. When 0 is specified, the maximum count is not enforced.',
      }),
    ),
    numericBinSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'numeric_bin_size is used when the column type used for a dimension is numeric or string.',
      }),
    ),
    sortColumn: t.Optional(
      t.String({
        description:
          'The column name to sort on for binning. This column can be the same column as this dimension or any other column used as a measure in the results. If sort_order is set to NONE, then this value is not used.',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(
        [
          'SORT_ORDER_UNSPECIFIED',
          'SORT_ORDER_NONE',
          'SORT_ORDER_ASCENDING',
          'SORT_ORDER_DESCENDING',
        ],
        { description: 'The sort order applied to the sort column.', default: undefined },
      ),
    ),
    timeBinSize: t.Optional(
      t.String({
        description:
          'time_bin_size is used when the data type specified by column is a time type and the bin size is determined by a time duration. If column_type is DATE, this must be a whole value multiple of 1 day. If column_type is TIME, this must be less than or equal to 24 hours.',
      }),
    ),
  },
  {
    description:
      'A chart dimension. Dimensions are a structured label, class, or category for a set of measurements in your data.',
  },
)

export const MeasureSchema = t.Object(
  {
    aggregationFunction: t.Optional(AggregationFunctionSchema),
    column: t.Optional(
      t.String({
        description: 'Required. The column name within in the dataset used for the measure.',
      }),
    ),
  },
  {
    description:
      'A chart measure. Measures represent a measured property in your chart data such as rainfall in inches, number of units sold, revenue gained, etc.',
  },
)

export const OpsAnalyticsQuerySchema = t.Object(
  {
    sql: t.Optional(
      t.String({
        description: 'A SQL query to fetch time series, category series, or numeric series data.',
      }),
    ),
  },
  {
    description:
      'Preview: A query that produces an aggregated response and supporting data. This is a preview feature and may be subject to change before final release.',
  },
)

export const IntervalSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export const PickTimeSeriesFilterSchema = t.Object(
  {
    direction: t.Optional(
      t.UnionEnum(['DIRECTION_UNSPECIFIED', 'TOP', 'BOTTOM'], {
        description: 'How to use the ranking to select time series that pass through the filter.',
        default: undefined,
      }),
    ),
    interval: t.Optional(IntervalSchema),
    numTimeSeries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many time series to allow to pass through the filter.',
      }),
    ),
    rankingMethod: t.Optional(
      t.UnionEnum(
        [
          'METHOD_UNSPECIFIED',
          'METHOD_MEAN',
          'METHOD_MAX',
          'METHOD_MIN',
          'METHOD_SUM',
          'METHOD_LATEST',
        ],
        {
          description:
            'ranking_method is applied to each time series independently to produce the value which will be used to compare the time series to other time series.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Describes a ranking-based time series filter. Each input time series is ranked with an aligner. The filter will allow up to num_time_series time series to pass through it, selecting them based on the relative ranking.For example, if ranking_method is METHOD_MEAN,direction is BOTTOM, and num_time_series is 3, then the 3 times series with the lowest mean values will pass through the filter.',
  },
)

export const StatisticalTimeSeriesFilterSchema = t.Object(
  {
    numTimeSeries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many time series to output.',
      }),
    ),
    rankingMethod: t.Optional(
      t.UnionEnum(['METHOD_UNSPECIFIED', 'METHOD_CLUSTER_OUTLIER'], {
        description:
          'rankingMethod is applied to a set of time series, and then the produced value for each individual time series is used to compare a given time series to others. These are methods that cannot be applied stream-by-stream, but rather require the full context of a request to evaluate time series.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A filter that ranks streams based on their statistical relation to other streams in a request. Note: This field is deprecated and completely ignored by the API.',
  },
)

export const TimeSeriesFilterSchema = t.Object(
  {
    aggregation: t.Optional(AggregationSchema),
    filter: t.Optional(
      t.String({
        description:
          'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
      }),
    ),
    pickTimeSeriesFilter: t.Optional(PickTimeSeriesFilterSchema),
    secondaryAggregation: t.Optional(AggregationSchema),
    statisticalTimeSeriesFilter: t.Optional(StatisticalTimeSeriesFilterSchema),
  },
  {
    description:
      'A filter that defines a subset of time series data that is displayed in a widget. Time series data is fetched using the ListTimeSeries (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.timeSeries/list) method.',
  },
)

export const RatioPartSchema = t.Object(
  {
    aggregation: t.Optional(AggregationSchema),
    filter: t.Optional(
      t.String({
        description:
          'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
      }),
    ),
  },
  {
    description:
      'Describes a query to build the numerator or denominator of a TimeSeriesFilterRatio.',
  },
)

export const TimeSeriesFilterRatioSchema = t.Object(
  {
    denominator: t.Optional(RatioPartSchema),
    numerator: t.Optional(RatioPartSchema),
    pickTimeSeriesFilter: t.Optional(PickTimeSeriesFilterSchema),
    secondaryAggregation: t.Optional(AggregationSchema),
    statisticalTimeSeriesFilter: t.Optional(StatisticalTimeSeriesFilterSchema),
  },
  {
    description:
      'A pair of time series filters that define a ratio computation. The output time series is the pair-wise division of each aligned element from the numerator and denominator time series.',
  },
)

export const TimeSeriesQuerySchema = t.Object(
  {
    opsAnalyticsQuery: t.Optional(OpsAnalyticsQuerySchema),
    outputFullDuration: t.Optional(
      t.Boolean({
        description:
          "Optional. If set, Cloud Monitoring will treat the full query duration as the alignment period so that there will be only 1 output value.*Note: This could override the configured alignment period except for the cases where a series of data points are expected, like - XyChart - Scorecard's spark chart",
      }),
    ),
    prometheusQuery: t.Optional(
      t.String({ description: 'A query used to fetch time series with PromQL.' }),
    ),
    timeSeriesFilter: t.Optional(TimeSeriesFilterSchema),
    timeSeriesFilterRatio: t.Optional(TimeSeriesFilterRatioSchema),
    timeSeriesQueryLanguage: t.Optional(
      t.String({ description: 'A query used to fetch time series with MQL.' }),
    ),
    unitOverride: t.Optional(
      t.String({
        description:
          'The unit of data contained in fetched time series. If non-empty, this unit will override any unit that accompanies fetched data. The format is the same as the unit (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.metricDescriptors) field in MetricDescriptor.',
      }),
    ),
  },
  {
    description:
      'TimeSeriesQuery collects the set of supported methods for querying time series data from the Stackdriver metrics API.',
  },
)

export const PieChartDataSetSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'A dimension is a structured label, class, or category for a set of measurements in your data.',
      }),
    ),
    measures: t.Optional(
      t.Array(MeasureSchema, {
        description:
          'A measure is a measured value of a property in your data. For example, rainfall in inches, number of units sold, revenue gained, etc.',
      }),
    ),
    minAlignmentPeriod: t.Optional(
      t.String({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      }),
    ),
    sliceNameTemplate: t.Optional(
      t.String({
        description:
          "Optional. A template for the name of the slice. This name will be displayed in the legend and the tooltip of the pie chart. It replaces the auto-generated names for the slices. For example, if the template is set to ${resource.labels.zone}, the zone's value will be used for the name instead of the default name.",
      }),
    ),
    timeSeriesQuery: t.Optional(TimeSeriesQuerySchema),
  },
  { description: 'Groups a time series query definition.' },
)

export const PieChartSchema = t.Object(
  {
    chartType: t.Optional(
      t.UnionEnum(['PIE_CHART_TYPE_UNSPECIFIED', 'PIE', 'DONUT'], {
        description: 'Required. Indicates the visualization type for the PieChart.',
        default: undefined,
      }),
    ),
    dataSets: t.Optional(
      t.Array(PieChartDataSetSchema, {
        description: "Required. The queries for the chart's data.",
      }),
    ),
    showLabels: t.Optional(
      t.Boolean({
        description: "Optional. Indicates whether or not the pie chart should show slices' labels",
      }),
    ),
  },
  { description: 'A widget that displays timeseries data as a pie or a donut.' },
)

export const GaugeViewSchema = t.Object(
  {
    lowerBound: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The lower bound for this gauge chart. The value of the chart should always be greater than or equal to this.',
      }),
    ),
    upperBound: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The upper bound for this gauge chart. The value of the chart should always be less than or equal to this.',
      }),
    ),
  },
  {
    description:
      "A gauge chart shows where the current value sits within a pre-defined range. The upper and lower bounds should define the possible range of values for the scorecard's query (inclusive).",
  },
)

export const SparkChartViewSchema = t.Object(
  {
    minAlignmentPeriod: t.Optional(
      t.String({
        description:
          'The lower bound on data point frequency in the chart implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes it would not make sense to fetch and align data at one minute intervals. This field is optional and exists only as a hint.',
      }),
    ),
    sparkChartType: t.Optional(
      t.UnionEnum(['SPARK_CHART_TYPE_UNSPECIFIED', 'SPARK_LINE', 'SPARK_BAR'], {
        description: 'Required. The type of sparkchart to show in this chartView.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A sparkChart is a small chart suitable for inclusion in a table-cell or inline in text. This message contains the configuration for a sparkChart to show up on a Scorecard, showing recent trends of the scorecard's timeseries.",
  },
)

export const ThresholdSchema = t.Object(
  {
    color: t.Optional(
      t.UnionEnum(['COLOR_UNSPECIFIED', 'YELLOW', 'RED'], {
        description: 'The state color for this threshold. Color is not allowed in a XyChart.',
        default: undefined,
      }),
    ),
    direction: t.Optional(
      t.UnionEnum(['DIRECTION_UNSPECIFIED', 'ABOVE', 'BELOW'], {
        description:
          'The direction for the current threshold. Direction is not allowed in a XyChart.',
        default: undefined,
      }),
    ),
    label: t.Optional(t.String({ description: 'A label for the threshold.' })),
    targetAxis: t.Optional(
      t.UnionEnum(['TARGET_AXIS_UNSPECIFIED', 'Y1', 'Y2'], {
        description:
          'The target axis to use for plotting the threshold. Target axis is not allowed in a Scorecard.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of the threshold. The value should be defined in the native scale of the metric.',
      }),
    ),
  },
  { description: 'Defines a threshold for categorizing time series values.' },
)

export const ScorecardSchema = t.Object(
  {
    blankView: t.Optional(EmptySchema),
    gaugeView: t.Optional(GaugeViewSchema),
    sparkChartView: t.Optional(SparkChartViewSchema),
    thresholds: t.Optional(
      t.Array(ThresholdSchema, {
        description:
          "The thresholds used to determine the state of the scorecard given the time series' current value. For an actual value x, the scorecard is in a danger state if x is less than or equal to a danger threshold that triggers below, or greater than or equal to a danger threshold that triggers above. Similarly, if x is above/below a warning threshold that triggers above/below, then the scorecard is in a warning state - unless x also puts it in a danger state. (Danger trumps warning.)As an example, consider a scorecard with the following four thresholds: { value: 90, category: 'DANGER', trigger: 'ABOVE', }, { value: 70, category: 'WARNING', trigger: 'ABOVE', }, { value: 10, category: 'DANGER', trigger: 'BELOW', }, { value: 20, category: 'WARNING', trigger: 'BELOW', } Then: values less than or equal to 10 would put the scorecard in a DANGER state, values greater than 10 but less than or equal to 20 a WARNING state, values strictly between 20 and 70 an OK state, values greater than or equal to 70 but less than 90 a WARNING state, and values greater than or equal to 90 a DANGER state.",
      }),
    ),
    timeSeriesQuery: t.Optional(TimeSeriesQuerySchema),
  },
  {
    description:
      'A widget showing the latest value of a metric, and how this value relates to one or more thresholds.',
  },
)

export const SectionHeaderSchema = t.Object(
  {
    dividerBelow: t.Optional(
      t.Boolean({
        description: 'Whether to insert a divider below the section in the table of contents',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'The subtitle of the section' })),
  },
  {
    description:
      'A widget that defines a new section header. Sections populate a table of contents and allow easier navigation of long-form content.',
  },
)

export const SingleViewGroupSchema = t.Object(
  {},
  {
    description:
      'A widget that groups the other widgets by using a dropdown menu. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
  },
)

export const TextStyleSchema = t.Object(
  {
    backgroundColor: t.Optional(
      t.String({ description: 'The background color as a hex string. "#RRGGBB" or "#RGB"' }),
    ),
    fontSize: t.Optional(
      t.UnionEnum(
        [
          'FONT_SIZE_UNSPECIFIED',
          'FS_EXTRA_SMALL',
          'FS_SMALL',
          'FS_MEDIUM',
          'FS_LARGE',
          'FS_EXTRA_LARGE',
        ],
        {
          description:
            'Font sizes for both the title and content. The title will still be larger relative to the content.',
          default: undefined,
        },
      ),
    ),
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'H_LEFT', 'H_CENTER', 'H_RIGHT'], {
        description: 'The horizontal alignment of both the title and content',
        default: undefined,
      }),
    ),
    padding: t.Optional(
      t.UnionEnum(
        [
          'PADDING_SIZE_UNSPECIFIED',
          'P_EXTRA_SMALL',
          'P_SMALL',
          'P_MEDIUM',
          'P_LARGE',
          'P_EXTRA_LARGE',
        ],
        { description: 'The amount of padding around the widget', default: undefined },
      ),
    ),
    pointerLocation: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The pointer location for this widget (also sometimes called a "tail")',
          default: undefined,
        },
      ),
    ),
    textColor: t.Optional(
      t.String({ description: 'The text color as a hex string. "#RRGGBB" or "#RGB"' }),
    ),
    verticalAlignment: t.Optional(
      t.UnionEnum(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'V_TOP', 'V_CENTER', 'V_BOTTOM'], {
        description: 'The vertical alignment of both the title and content',
        default: undefined,
      }),
    ),
  },
  { description: 'Properties that determine how the title and content are styled' },
)

export const TextSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'The text content to be displayed.' })),
    format: t.Optional(
      t.UnionEnum(['FORMAT_UNSPECIFIED', 'MARKDOWN', 'RAW'], {
        description: 'How the text content is formatted.',
        default: undefined,
      }),
    ),
    style: t.Optional(TextStyleSchema),
  },
  { description: 'A widget that displays textual content.' },
)

export const ColumnSettingsSchema = t.Object(
  {
    column: t.Optional(t.String({ description: 'Required. The id of the column.' })),
    visible: t.Optional(
      t.Boolean({ description: 'Required. Whether the column should be visible on page load.' }),
    ),
  },
  { description: "The persistent settings for a table's columns." },
)

export const TableDisplayOptionsSchema = t.Object(
  {
    shownColumns: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. This field is unused and has been replaced by TimeSeriesTable.column_settings',
        deprecated: true,
      }),
    ),
  },
  { description: 'Table display options that can be reused.' },
)

export const TableDataSetSchema = t.Object(
  {
    minAlignmentPeriod: t.Optional(
      t.String({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      }),
    ),
    tableDisplayOptions: t.Optional(TableDisplayOptionsSchema),
    tableTemplate: t.Optional(
      t.String({
        description:
          'Optional. A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label\'s value i.e. "${resource.labels.project_id}."',
      }),
    ),
    timeSeriesQuery: t.Optional(TimeSeriesQuerySchema),
  },
  { description: 'Groups a time series query definition with table options.' },
)

export const TimeSeriesTableSchema = t.Object(
  {
    columnSettings: t.Optional(
      t.Array(ColumnSettingsSchema, {
        description: 'Optional. The list of the persistent column settings for the table.',
      }),
    ),
    dataSets: t.Optional(
      t.Array(TableDataSetSchema, { description: 'Required. The data displayed in this table.' }),
    ),
    metricVisualization: t.Optional(
      t.UnionEnum(['METRIC_VISUALIZATION_UNSPECIFIED', 'NUMBER', 'BAR'], {
        description: 'Optional. Store rendering strategy',
        default: undefined,
      }),
    ),
  },
  { description: 'A table that displays time series data.' },
)

export const DataSetSchema = t.Object(
  {
    breakdowns: t.Optional(
      t.Array(BreakdownSchema, {
        description: 'Optional. The collection of breakdowns to be applied to the dataset.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(DimensionSchema, { description: 'Optional. A collection of dimension columns.' }),
    ),
    legendTemplate: t.Optional(
      t.String({
        description:
          "A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label's value.",
      }),
    ),
    measures: t.Optional(
      t.Array(MeasureSchema, { description: 'Optional. A collection of measures.' }),
    ),
    minAlignmentPeriod: t.Optional(
      t.String({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      }),
    ),
    plotType: t.Optional(
      t.UnionEnum(['PLOT_TYPE_UNSPECIFIED', 'LINE', 'STACKED_AREA', 'STACKED_BAR', 'HEATMAP'], {
        description: 'How this data should be plotted on the chart.',
        default: undefined,
      }),
    ),
    targetAxis: t.Optional(
      t.UnionEnum(['TARGET_AXIS_UNSPECIFIED', 'Y1', 'Y2'], {
        description: 'Optional. The target axis to use for plotting the metric.',
        default: undefined,
      }),
    ),
    timeSeriesQuery: t.Optional(TimeSeriesQuerySchema),
  },
  { description: 'Groups a time series query definition with charting options.' },
)

export const XyChartSchema = t.Object(
  {
    chartOptions: t.Optional(ChartOptionsSchema),
    dataSets: t.Optional(
      t.Array(DataSetSchema, { description: 'Required. The data displayed in this chart.' }),
    ),
    thresholds: t.Optional(
      t.Array(ThresholdSchema, {
        description: 'Threshold lines drawn horizontally across the chart.',
      }),
    ),
    timeshiftDuration: t.Optional(
      t.String({
        description:
          'The duration used to display a comparison chart. A comparison chart simultaneously shows values from two similar-length time periods (e.g., week-over-week metrics). The duration must be positive, and it can only be applied to charts with data sets of LINE plot type.',
      }),
    ),
    xAxis: t.Optional(AxisSchema),
    y2Axis: t.Optional(AxisSchema),
    yAxis: t.Optional(AxisSchema),
  },
  { description: 'A chart that displays data on a 2D (X and Y axes) plane.' },
)

export const WidgetSchema = t.Object(
  {
    alertChart: t.Optional(AlertChartSchema),
    blank: t.Optional(EmptySchema),
    collapsibleGroup: t.Optional(CollapsibleGroupSchema),
    errorReportingPanel: t.Optional(ErrorReportingPanelSchema),
    id: t.Optional(
      t.String({
        description:
          'Optional. The widget id. Ids may be made up of alphanumerics, dashes and underscores. Widget ids are optional.',
      }),
    ),
    incidentList: t.Optional(IncidentListSchema),
    logsPanel: t.Optional(LogsPanelSchema),
    pieChart: t.Optional(PieChartSchema),
    scorecard: t.Optional(ScorecardSchema),
    sectionHeader: t.Optional(SectionHeaderSchema),
    singleViewGroup: t.Optional(SingleViewGroupSchema),
    text: t.Optional(TextSchema),
    timeSeriesTable: t.Optional(TimeSeriesTableSchema),
    title: t.Optional(t.String({ description: 'Optional. The title of the widget.' })),
    xyChart: t.Optional(XyChartSchema),
  },
  {
    description:
      'Widget contains a single dashboard component and configuration of how to present the component in the dashboard.',
  },
)

export const ColumnSchema = t.Object(
  {
    weight: t.Optional(
      t.String({
        description:
          'The relative weight of this column. The column weight is used to adjust the width of columns on the screen (relative to peers). Greater the weight, greater the width of the column on the screen. If omitted, a value of 1 is used while rendering.',
      }),
    ),
    widgets: t.Optional(
      t.Array(WidgetSchema, {
        description: 'The display widgets arranged vertically in this column.',
      }),
    ),
  },
  { description: 'Defines the layout properties and content for a column.' },
)

export const ColumnLayoutSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(ColumnSchema, { description: 'The columns of content to display.' }),
    ),
  },
  {
    description:
      'A simplified layout that divides the available space into vertical columns and arranges a set of widgets vertically in each column.',
  },
)

export const DashboardFilterSchema = t.Object(
  {
    filterType: t.Optional(
      t.UnionEnum(
        [
          'FILTER_TYPE_UNSPECIFIED',
          'RESOURCE_LABEL',
          'METRIC_LABEL',
          'USER_METADATA_LABEL',
          'SYSTEM_METADATA_LABEL',
          'GROUP',
        ],
        { description: 'The specified filter type', default: undefined },
      ),
    ),
    labelKey: t.Optional(t.String({ description: 'Required. The key for the label' })),
    stringValue: t.Optional(t.String({ description: 'A variable-length string value.' })),
    templateVariable: t.Optional(
      t.String({
        description:
          'The placeholder text that can be referenced in a filter string or MQL query. If omitted, the dashboard filter will be applied to all relevant widgets in the dashboard.',
      }),
    ),
  },
  { description: 'A filter to reduce the amount of data charted in relevant widgets.' },
)

export const GridLayoutSchema = t.Object(
  {
    columns: t.Optional(
      t.String({
        description:
          "The number of columns into which the view's width is divided. If omitted or set to zero, a system default will be used while rendering.",
      }),
    ),
    widgets: t.Optional(
      t.Array(WidgetSchema, {
        description: 'The informational elements that are arranged into the columns row-first.',
      }),
    ),
  },
  {
    description:
      'A basic layout divides the available space into vertical columns of equal width and arranges a list of widgets using a row-first strategy.',
  },
)

export const TileSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The height of the tile, measured in grid blocks. Tiles must have a minimum height of 1.',
      }),
    ),
    widget: t.Optional(WidgetSchema),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The width of the tile, measured in grid blocks. Tiles must have a minimum width of 1.',
      }),
    ),
    xPos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-indexed position of the tile in grid blocks relative to the left edge of the grid. Tiles must be contained within the specified number of columns. x_pos cannot be negative.',
      }),
    ),
    yPos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-indexed position of the tile in grid blocks relative to the top edge of the grid. y_pos cannot be negative.',
      }),
    ),
  },
  {
    description:
      'A single tile in the mosaic. The placement and size of the tile are configurable.',
  },
)

export const MosaicLayoutSchema = t.Object(
  {
    columns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of columns in the mosaic grid. The number of columns must be between 1 and 12, inclusive.',
      }),
    ),
    tiles: t.Optional(t.Array(TileSchema, { description: 'The tiles to display.' })),
  },
  {
    description:
      'A mosaic layout divides the available space into a grid of blocks, and overlays the grid with tiles. Unlike GridLayout, tiles may span multiple grid blocks and can be placed at arbitrary locations in the grid.',
  },
)

export const RowSchema = t.Object(
  {
    weight: t.Optional(
      t.String({
        description:
          'The relative weight of this row. The row weight is used to adjust the height of rows on the screen (relative to peers). Greater the weight, greater the height of the row on the screen. If omitted, a value of 1 is used while rendering.',
      }),
    ),
    widgets: t.Optional(
      t.Array(WidgetSchema, {
        description: 'The display widgets arranged horizontally in this row.',
      }),
    ),
  },
  { description: 'Defines the layout properties and content for a row.' },
)

export const RowLayoutSchema = t.Object(
  { rows: t.Optional(t.Array(RowSchema, { description: 'The rows of content to display.' })) },
  {
    description:
      'A simplified layout that divides the available space into rows and arranges a set of widgets horizontally in each row.',
  },
)

export const DashboardSchema = t.Object(
  {
    columnLayout: t.Optional(ColumnLayoutSchema),
    dashboardFilters: t.Optional(
      t.Array(DashboardFilterSchema, {
        description: 'Filters to reduce the amount of data charted based on the filter criteria.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. The mutable, human-readable name.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
      }),
    ),
    gridLayout: t.Optional(GridLayoutSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels applied to the dashboard' }),
    ),
    mosaicLayout: t.Optional(MosaicLayoutSchema),
    name: t.Optional(t.String({ description: 'Identifier. The resource name of the dashboard.' })),
    rowLayout: t.Optional(RowLayoutSchema),
  },
  {
    description:
      'A Google Stackdriver dashboard. Dashboards define the content and layout of pages in the Stackdriver web application.',
  },
)

export const DroppedLabelsSchema = t.Object(
  {
    label: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Map from label to its value, for all labels dropped in any aggregation.',
      }),
    ),
  },
  {
    description:
      'A set of (label, value) pairs that were removed from a Distribution time series during aggregation and then added as an attachment to a Distribution.Exemplar.The full label set for the exemplars is constructed by using the dropped pairs in combination with the label values that remain on the aggregated Distribution time series. The constructed full label set can be used to identify the specific entity, such as the instance or job, which might be contributing to a long-tail. However, with dropped labels, the storage requirements are reduced because only the aggregated distribution values for a large group of time series are stored.Note that there are no guarantees on ordering of the labels from exemplar-to-exemplar and from distribution-to-distribution in the same stream, and there may be duplicates. It is up to clients to resolve any ambiguities.',
  },
)

export const OptionSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The option\'s name. For protobuf built-in options (options defined in descriptor.proto), this is the short name. For example, "map_entry". For custom options, it should be the fully-qualified name. For example, "google.api.http".',
      }),
    ),
    value: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "The option's value packed in an Any message. If the value is a primitive, the corresponding wrapper type defined in google/protobuf/wrappers.proto should be used. If the value is an enum, it should be stored as an int32 value using the google.protobuf.Int32Value type.",
      }),
    ),
  },
  {
    description:
      'A protocol buffer option, which can be attached to a message, field, enumeration, etc.',
  },
)

export const FieldSchema = t.Object(
  {
    cardinality: t.Optional(
      t.UnionEnum(
        [
          'CARDINALITY_UNKNOWN',
          'CARDINALITY_OPTIONAL',
          'CARDINALITY_REQUIRED',
          'CARDINALITY_REPEATED',
        ],
        { description: 'The field cardinality.', default: undefined },
      ),
    ),
    defaultValue: t.Optional(
      t.String({
        description: 'The string value of the default value of this field. Proto2 syntax only.',
      }),
    ),
    jsonName: t.Optional(t.String({ description: 'The field JSON name.' })),
    kind: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The field type.', default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'The field name.' })),
    number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The field number.',
      }),
    ),
    oneofIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the field type in Type.oneofs, for message or enumeration types. The first type has index 1; zero means the type is not in the list.',
      }),
    ),
    options: t.Optional(t.Array(OptionSchema, { description: 'The protocol buffer options.' })),
    packed: t.Optional(
      t.Boolean({ description: 'Whether to use alternative packed wire representation.' }),
    ),
    typeUrl: t.Optional(
      t.String({
        description:
          'The field type URL, without the scheme, for message or enumeration types. Example: "type.googleapis.com/google.protobuf.Timestamp".',
      }),
    ),
  },
  { description: 'A single field of a message type.' },
)

export const HttpBodySchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: t.Optional(
      t.String({ format: 'byte', description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      }),
    ),
  },
  {
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page.This message can be used both in streaming and non-streaming API methods in the request as well as the response.It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body.Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export const ListDashboardsResponseSchema = t.Object(
  {
    dashboards: t.Optional(
      t.Array(DashboardSchema, { description: 'The list of requested dashboards.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more results than have been returned, then this field is set to a non-empty value. To see the additional results, use that value as page_token in the next call to this method.',
      }),
    ),
  },
  { description: 'The ListDashboards request.' },
)

export const MonitoredProjectSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when this MonitoredProject was created.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
      }),
    ),
  },
  {
    description:
      'A project being monitored (https://cloud.google.com/monitoring/settings/multiple-projects#create-multi) by a Metrics Scope.',
  },
)

export const MetricsScopeSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when this Metrics Scope was created.',
        readOnly: true,
      }),
    ),
    monitoredProjects: t.ReadonlyOptional(
      t.Array(MonitoredProjectSchema, {
        description: 'Output only. The list of projects monitored by this Metrics Scope.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the Monitoring Metrics Scope. On input, the resource name can be specified with the scoping project ID or number. On output, the resource name is specified with the scoping project number. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when this Metrics Scope record was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a Metrics Scope (https://cloud.google.com/monitoring/settings#concept-scope) in Cloud Monitoring, which specifies one or more Google projects and zero or more AWS accounts to monitor together.',
  },
)

export const ListMetricsScopesByMonitoredProjectResponseSchema = t.Object(
  {
    metricsScopes: t.Optional(
      t.Array(MetricsScopeSchema, {
        description:
          'A set of all metrics scopes that the specified monitored project has been added to.',
      }),
    ),
  },
  { description: 'Response for the ListMetricsScopesByMonitoredProject method.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The time when the batch request was received.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'], {
        description: 'Current state of the batch operation.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  {
    description:
      'Contains metadata for longrunning operation for the edit Metrics Scope endpoints.',
  },
)

export const QueryExemplarsRequestSchema = t.Object(
  {
    end: t.Optional(
      t.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      }),
    ),
    start: t.Optional(
      t.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
  },
  {
    description:
      'QueryExemplarsRequest holds all parameters of the Prometheus upstream API for querying exemplars.',
  },
)

export const QueryInstantRequestSchema = t.Object(
  {
    query: t.Optional(
      t.String({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      }),
    ),
    time: t.Optional(
      t.String({
        description:
          'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      }),
    ),
  },
  {
    description:
      'QueryInstantRequest holds all parameters of the Prometheus upstream instant query API plus GCM specific parameters.',
  },
)

export const QueryLabelsRequestSchema = t.Object(
  {
    end: t.Optional(
      t.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    match: t.Optional(
      t.String({
        description:
          'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
      }),
    ),
    start: t.Optional(
      t.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
  },
  {
    description:
      'QueryLabelsRequest holds all parameters of the Prometheus upstream API for returning a list of label names.',
  },
)

export const QueryRangeRequestSchema = t.Object(
  {
    end: t.Optional(
      t.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      }),
    ),
    start: t.Optional(
      t.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    step: t.Optional(
      t.String({
        description:
          'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      }),
    ),
  },
  {
    description:
      'QueryRangeRequest holds all parameters of the Prometheus upstream range query API plus GCM specific parameters.',
  },
)

export const QuerySeriesRequestSchema = t.Object(
  {
    end: t.Optional(
      t.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    start: t.Optional(
      t.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
  },
  {
    description:
      'QuerySeries holds all parameters of the Prometheus upstream API for querying series.',
  },
)

export const SourceContextSchema = t.Object(
  {
    fileName: t.Optional(
      t.String({
        description:
          'The path-qualified name of the .proto file that contained the associated protobuf element. For example: "google/protobuf/source_context.proto".',
      }),
    ),
  },
  {
    description:
      'SourceContext represents information about the source of a protobuf element, like the file in which it is defined.',
  },
)

export const SpanContextSchema = t.Object(
  {
    spanName: t.Optional(
      t.String({
        description:
          'The resource name of the span. The format is: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] [TRACE_ID] is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array.[SPAN_ID] is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array.',
      }),
    ),
  },
  {
    description:
      'The context of a span. This is attached to an Exemplar in Distribution values during aggregation.It contains the name of a span with format: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] ',
  },
)

export const TypeSchema = t.Object(
  {
    edition: t.Optional(
      t.String({
        description: 'The source edition string, only valid when syntax is SYNTAX_EDITIONS.',
      }),
    ),
    fields: t.Optional(t.Array(FieldSchema, { description: 'The list of fields.' })),
    name: t.Optional(t.String({ description: 'The fully qualified message name.' })),
    oneofs: t.Optional(
      t.Array(t.String(), {
        description: 'The list of types appearing in oneof definitions in this type.',
      }),
    ),
    options: t.Optional(t.Array(OptionSchema, { description: 'The protocol buffer options.' })),
    sourceContext: t.Optional(SourceContextSchema),
    syntax: t.Optional(
      t.UnionEnum(['SYNTAX_PROTO2', 'SYNTAX_PROTO3', 'SYNTAX_EDITIONS'], {
        description: 'The source syntax.',
        default: undefined,
      }),
    ),
  },
  { description: 'A protocol buffer message type.' },
)
