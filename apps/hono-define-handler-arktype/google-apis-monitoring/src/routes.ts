import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AggregationSchema = type({
  'alignmentPeriod?': type('string').describe(
    'The alignment_period specifies a time interval, in seconds, that is used to divide the data in all the time series into consistent blocks of time. This will be done before the per-series aligner can be applied to the data.The value must be at least 60 seconds. If a per-series aligner other than ALIGN_NONE is specified, this field is required or an error is returned. If no per-series aligner is specified, or the aligner ALIGN_NONE is specified, then this field is ignored.The maximum value of the alignment_period is 2 years, or 104 weeks.',
  ),
  'crossSeriesReducer?': type(
    "'REDUCE_NONE' | 'REDUCE_MEAN' | 'REDUCE_MIN' | 'REDUCE_MAX' | 'REDUCE_SUM' | 'REDUCE_STDDEV' | 'REDUCE_COUNT' | 'REDUCE_COUNT_TRUE' | 'REDUCE_COUNT_FALSE' | 'REDUCE_FRACTION_TRUE' | 'REDUCE_PERCENTILE_99' | 'REDUCE_PERCENTILE_95' | 'REDUCE_PERCENTILE_50' | 'REDUCE_PERCENTILE_05'",
  ).describe(
    'The reduction operation to be used to combine time series into a single time series, where the value of each data point in the resulting series is a function of all the already aligned values in the input time series.Not all reducer operations can be applied to all time series. The valid choices depend on the metric_kind and the value_type of the original time series. Reduction can yield a time series with a different metric_kind or value_type than the input time series.Time series data must first be aligned (see per_series_aligner) in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified, and must not be ALIGN_NONE. An alignment_period must also be specified; otherwise, an error is returned.',
  ),
  'groupByFields?': type('string[]').describe(
    'The set of fields to preserve when cross_series_reducer is specified. The group_by_fields determine how the time series are partitioned into subsets prior to applying the aggregation operation. Each subset contains time series that have the same value for each of the grouping fields. Each individual time series is a member of exactly one subset. The cross_series_reducer is applied to each subset of time series. It is not possible to reduce across different resource types, so this field implicitly contains resource.type. Fields not specified in group_by_fields are aggregated away. If group_by_fields is not specified and all the time series have the same resource type, then the time series are aggregated into a single output time series. If cross_series_reducer is not defined, this field is ignored.',
  ),
  'perSeriesAligner?': type
    .enumerated(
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
    )
    .describe(
      'An Aligner describes how to bring the data points in a single time series into temporal alignment. Except for ALIGN_NONE, all alignments cause all the data points in an alignment_period to be mathematically grouped together, resulting in a single data point for each alignment_period with end timestamp at the end of the period.Not all alignment operations may be applied to all time series. The valid choices depend on the metric_kind and value_type of the original time series. Alignment can change the metric_kind or the value_type of the time series.Time series data must be aligned in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified and not equal to ALIGN_NONE and alignment_period must be specified; otherwise, an error is returned.',
    ),
}).describe(
  'Describes how to combine multiple time series to provide a different view of the data. Aggregation of time series is done in two steps. First, each time series in the set is aligned to the same time interval boundaries, then the set of time series is optionally reduced in number.Alignment consists of applying the per_series_aligner operation to each time series after its data has been divided into regular alignment_period time intervals. This process takes all of the data points in an alignment period, applies a mathematical transformation such as averaging, minimum, maximum, delta, etc., and converts them into a single data point per period.Reduction is when the aligned and transformed time series can optionally be combined, reducing the number of time series through similar mathematical transformations. Reduction involves applying a cross_series_reducer to all the time series, optionally sorting the time series into subsets with group_by_fields, and applying the reducer to each subset.The raw time series data can contain a huge amount of information from multiple sources. Alignment and reduction transforms this mass of data into a more manageable and representative collection of data, for example "the 95% latency across the average of all tasks in a cluster". This representative data can be more easily graphed and comprehended, and the individual time series data is still available for later drilldown. For more details, see Filtering and aggregation (https://cloud.google.com/monitoring/api/v3/aggregation).',
)

export type Aggregation = typeof AggregationSchema.infer

export const ParameterSchema = type({
  'doubleValue?': type('number').describe('A floating-point parameter value.'),
  'intValue?': type('string').describe('An integer parameter value.'),
}).describe(
  'Preview: Parameter value applied to the aggregation function. This is a preview feature and may be subject to change before final release.',
)

export type Parameter = typeof ParameterSchema.infer

export const AggregationFunctionSchema = type({
  'parameters?': type(ParameterSchema)
    .array()
    .describe(
      'Optional. Parameters applied to the aggregation function. Only used for functions that require them.',
    ),
  'type?': type('string').describe(
    'Required. The type of aggregation function, must be one of the following: "none" - no function. "percentile" - APPROX_QUANTILES() - 1 parameter numeric value "average" - AVG() "count" - COUNT() "count-distinct" - COUNT(DISTINCT) "count-distinct-approx" - APPROX_COUNT_DISTINCT() "max" - MAX() "min" - MIN() "sum" - SUM()',
  ),
}).describe(
  'Preview: An identifier for an aggregation function. Aggregation functions are SQL functions that group or transform data from multiple points to a single point. This is a preview feature and may be subject to change before final release.',
)

export type AggregationFunction = typeof AggregationFunctionSchema.infer

export const AlertChartSchema = type({
  'name?': type('string').describe(
    'Required. The resource name of the alert policy. The format is: projects/[PROJECT_ID_OR_NUMBER]/alertPolicies/[ALERT_POLICY_ID] ',
  ),
}).describe('A chart that displays alert policy data.')

export type AlertChart = typeof AlertChartSchema.infer

export const AxisSchema = type({
  'label?': type('string').describe('The label of the axis.'),
  'scale?': type("'SCALE_UNSPECIFIED' | 'LINEAR' | 'LOG10'").describe(
    'The axis scale. By default, a linear scale is used.',
  ),
}).describe('A chart axis.')

export type Axis = typeof AxisSchema.infer

export const BreakdownSchema = type({
  'aggregationFunction?': AggregationFunctionSchema.describe(
    'Required. The Aggregation function is applied across all data in each breakdown created.',
  ),
  'column?': type('string').describe(
    'Required. The name of the column in the dataset containing the breakdown values.',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. A limit to the number of breakdowns. If set to zero then all possible breakdowns are applied. The list of breakdowns is dependent on the value of the sort_order field.',
  ),
  'sortOrder?': type(
    "'SORT_ORDER_UNSPECIFIED' | 'SORT_ORDER_NONE' | 'SORT_ORDER_ASCENDING' | 'SORT_ORDER_DESCENDING'",
  ).describe('Required. The sort order is applied to the values of the breakdown column.'),
}).describe(
  'Preview: A breakdown is an aggregation applied to the measures over a specified column. A breakdown can result in multiple series across a category for the provided measure. This is a preview feature and may be subject to change before final release.',
)

export type Breakdown = typeof BreakdownSchema.infer

export const ChartOptionsSchema = type({
  'displayHorizontal?': type('boolean').describe(
    'Preview: Configures whether the charted values are shown on the horizontal or vertical axis. By default, values are represented the vertical axis. This is a preview feature and may be subject to change before final release.',
  ),
  'mode?': type("'MODE_UNSPECIFIED' | 'COLOR' | 'X_RAY' | 'STATS'").describe('The chart mode.'),
}).describe('Options to control visual rendering of a chart.')

export type ChartOptions = typeof ChartOptionsSchema.infer

export const CollapsibleGroupSchema = type({
  'collapsed?': type('boolean').describe('The collapsed state of the widget on first page load.'),
}).describe(
  'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
)

export type CollapsibleGroup = typeof CollapsibleGroupSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
)

export type Empty = typeof EmptySchema.infer

export const ErrorReportingPanelSchema = type({
  'projectNames?': type('string[]').describe(
    'The resource name of the Google Cloud Platform project. Written as projects/{projectID} or projects/{projectNumber}, where {projectID} and {projectNumber} can be found in the Google Cloud console (https://support.google.com/cloud/answer/6158840).Examples: projects/my-project-123, projects/5551234.',
  ),
  'services?': type('string[]').describe(
    'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to version, which can be changed whenever new code is deployed.Contains the service name for error reports extracted from Google App Engine logs or default if the App Engine default service is used.',
  ),
  'versions?': type('string[]').describe(
    'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
  ),
}).describe('A widget that displays a list of error groups.')

export type ErrorReportingPanel = typeof ErrorReportingPanelSchema.infer

export const MonitoredResourceSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Required. Values for all of the labels listed in the associated monitored resource descriptor. For example, Compute Engine VM instances use the labels "project_id", "instance_id", and "zone".',
  ),
  'type?': type('string').describe(
    'Required. The monitored resource type. This field must match the type field of a MonitoredResourceDescriptor object. For example, the type of a Compute Engine VM instance is gce_instance. For a list of types, see Monitoring resource types (https://cloud.google.com/monitoring/api/resources) and Logging resource types (https://cloud.google.com/logging/docs/api/v2/resource-list).',
  ),
}).describe(
  'An object representing a resource that can be used for monitoring, logging, billing, or other purposes. Examples include virtual machine instances, databases, and storage devices such as disks. The type field identifies a MonitoredResourceDescriptor object that describes the resource\'s schema. Information in the labels field identifies the actual resource and its attributes according to the schema. For example, a particular Compute Engine VM instance could be represented by the following object, because the MonitoredResourceDescriptor for "gce_instance" has labels "project_id", "instance_id" and "zone": { "type": "gce_instance", "labels": { "project_id": "my-project", "instance_id": "12345678901234", "zone": "us-central1-a" }} ',
)

export type MonitoredResource = typeof MonitoredResourceSchema.infer

export const IncidentListSchema = type({
  'monitoredResources?': type(MonitoredResourceSchema)
    .array()
    .describe(
      "Optional. The monitored resource for which incidents are listed. The resource doesn't need to be fully specified. That is, you can specify the resource type but not the values of the resource labels. The resource type and labels are used for filtering.",
    ),
  'policyNames?': type('string[]').describe(
    "Optional. A list of alert policy names to filter the incident list by. Don't include the project ID prefix in the policy name. For example, use alertPolicies/utilization.",
  ),
}).describe('A widget that displays a list of incidents')

export type IncidentList = typeof IncidentListSchema.infer

export const LogsPanelSchema = type({
  'filter?': type('string').describe(
    'A filter that chooses which log entries to return. See Advanced Logs Queries (https://cloud.google.com/logging/docs/view/advanced-queries). Only log entries that match the filter are returned. An empty filter matches all log entries.',
  ),
  'resourceNames?': type('string[]').describe(
    'The names of logging resources to collect logs for. Currently only projects are supported. If empty, the widget will default to the host project.',
  ),
}).describe('A widget that displays a stream of log.')

export type LogsPanel = typeof LogsPanelSchema.infer

export const DimensionSchema = type({
  'column?': type('string').describe(
    'Required. The name of the column in the source SQL query that is used to chart the dimension.',
  ),
  'columnType?': type('string').describe(
    'Optional. The type of the dimension column. This is relevant only if one of the bin_size fields is set. If it is empty, the type TIMESTAMP or INT64 will be assumed based on which bin_size field is set. If populated, this should be set to one of the following types: DATE, TIME, DATETIME, TIMESTAMP, BIGNUMERIC, INT64, NUMERIC, FLOAT64.',
  ),
  'floatBinSize?': type('number').describe(
    'Optional. float_bin_size is used when the column type used for a dimension is a floating point numeric column.',
  ),
  'maxBinCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A limit to the number of bins generated. When 0 is specified, the maximum count is not enforced.',
  ),
  'numericBinSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'numeric_bin_size is used when the column type used for a dimension is numeric or string.',
  ),
  'sortColumn?': type('string').describe(
    'The column name to sort on for binning. This column can be the same column as this dimension or any other column used as a measure in the results. If sort_order is set to NONE, then this value is not used.',
  ),
  'sortOrder?': type(
    "'SORT_ORDER_UNSPECIFIED' | 'SORT_ORDER_NONE' | 'SORT_ORDER_ASCENDING' | 'SORT_ORDER_DESCENDING'",
  ).describe('The sort order applied to the sort column.'),
  'timeBinSize?': type('string').describe(
    'time_bin_size is used when the data type specified by column is a time type and the bin size is determined by a time duration. If column_type is DATE, this must be a whole value multiple of 1 day. If column_type is TIME, this must be less than or equal to 24 hours.',
  ),
}).describe(
  'A chart dimension. Dimensions are a structured label, class, or category for a set of measurements in your data.',
)

export type Dimension = typeof DimensionSchema.infer

export const MeasureSchema = type({
  'aggregationFunction?': AggregationFunctionSchema.describe(
    'Required. The aggregation function applied to the input column. This must not be set to "none" unless binning is disabled on the dimension. The aggregation function is used to group points on the dimension bins.',
  ),
  'column?': type('string').describe(
    'Required. The column name within in the dataset used for the measure.',
  ),
}).describe(
  'A chart measure. Measures represent a measured property in your chart data such as rainfall in inches, number of units sold, revenue gained, etc.',
)

export type Measure = typeof MeasureSchema.infer

export const OpsAnalyticsQuerySchema = type({
  'sql?': type('string').describe(
    'A SQL query to fetch time series, category series, or numeric series data.',
  ),
}).describe(
  'Preview: A query that produces an aggregated response and supporting data. This is a preview feature and may be subject to change before final release.',
)

export type OpsAnalyticsQuery = typeof OpsAnalyticsQuerySchema.infer

export const IntervalSchema = type({
  'endTime?': type('string').describe(
    'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
  ),
  'startTime?': type('string').describe(
    'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
  ),
}).describe(
  'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
)

export type Interval = typeof IntervalSchema.infer

export const PickTimeSeriesFilterSchema = type({
  'direction?': type("'DIRECTION_UNSPECIFIED' | 'TOP' | 'BOTTOM'").describe(
    'How to use the ranking to select time series that pass through the filter.',
  ),
  'interval?': IntervalSchema.describe(
    'Select the top N streams/time series within this time interval',
  ),
  'numTimeSeries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many time series to allow to pass through the filter.',
  ),
  'rankingMethod?': type(
    "'METHOD_UNSPECIFIED' | 'METHOD_MEAN' | 'METHOD_MAX' | 'METHOD_MIN' | 'METHOD_SUM' | 'METHOD_LATEST'",
  ).describe(
    'ranking_method is applied to each time series independently to produce the value which will be used to compare the time series to other time series.',
  ),
}).describe(
  'Describes a ranking-based time series filter. Each input time series is ranked with an aligner. The filter will allow up to num_time_series time series to pass through it, selecting them based on the relative ranking.For example, if ranking_method is METHOD_MEAN,direction is BOTTOM, and num_time_series is 3, then the 3 times series with the lowest mean values will pass through the filter.',
)

export type PickTimeSeriesFilter = typeof PickTimeSeriesFilterSchema.infer

export const StatisticalTimeSeriesFilterSchema = type({
  'numTimeSeries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many time series to output.',
  ),
  'rankingMethod?': type("'METHOD_UNSPECIFIED' | 'METHOD_CLUSTER_OUTLIER'").describe(
    'rankingMethod is applied to a set of time series, and then the produced value for each individual time series is used to compare a given time series to others. These are methods that cannot be applied stream-by-stream, but rather require the full context of a request to evaluate time series.',
  ),
}).describe(
  'A filter that ranks streams based on their statistical relation to other streams in a request. Note: This field is deprecated and completely ignored by the API.',
)

export type StatisticalTimeSeriesFilter = typeof StatisticalTimeSeriesFilterSchema.infer

export const TimeSeriesFilterSchema = type({
  'aggregation?': AggregationSchema.describe(
    'By default, the raw time series data is returned. Use this field to combine multiple time series for different views of the data.',
  ),
  'filter?': type('string').describe(
    'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
  ),
  'pickTimeSeriesFilter?': PickTimeSeriesFilterSchema.describe('Ranking based time series filter.'),
  'secondaryAggregation?': AggregationSchema.describe(
    'Apply a second aggregation after aggregation is applied.',
  ),
  'statisticalTimeSeriesFilter?': StatisticalTimeSeriesFilterSchema.describe(
    'Statistics based time series filter. Note: This field is deprecated and completely ignored by the API.',
  ),
}).describe(
  'A filter that defines a subset of time series data that is displayed in a widget. Time series data is fetched using the ListTimeSeries (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.timeSeries/list) method.',
)

export type TimeSeriesFilter = typeof TimeSeriesFilterSchema.infer

export const RatioPartSchema = type({
  'aggregation?': AggregationSchema.describe(
    'By default, the raw time series data is returned. Use this field to combine multiple time series for different views of the data.',
  ),
  'filter?': type('string').describe(
    'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
  ),
}).describe('Describes a query to build the numerator or denominator of a TimeSeriesFilterRatio.')

export type RatioPart = typeof RatioPartSchema.infer

export const TimeSeriesFilterRatioSchema = type({
  'denominator?': RatioPartSchema.describe('The denominator of the ratio.'),
  'numerator?': RatioPartSchema.describe('The numerator of the ratio.'),
  'pickTimeSeriesFilter?': PickTimeSeriesFilterSchema.describe('Ranking based time series filter.'),
  'secondaryAggregation?': AggregationSchema.describe(
    'Apply a second aggregation after the ratio is computed.',
  ),
  'statisticalTimeSeriesFilter?': StatisticalTimeSeriesFilterSchema.describe(
    'Statistics based time series filter. Note: This field is deprecated and completely ignored by the API.',
  ),
}).describe(
  'A pair of time series filters that define a ratio computation. The output time series is the pair-wise division of each aligned element from the numerator and denominator time series.',
)

export type TimeSeriesFilterRatio = typeof TimeSeriesFilterRatioSchema.infer

export const TimeSeriesQuerySchema = type({
  'opsAnalyticsQuery?': OpsAnalyticsQuerySchema.describe(
    'Preview: A query used to fetch a time series, category series, or numeric series with SQL. This is a preview feature and may be subject to change before final release.',
  ),
  'outputFullDuration?': type('boolean').describe(
    "Optional. If set, Cloud Monitoring will treat the full query duration as the alignment period so that there will be only 1 output value.*Note: This could override the configured alignment period except for the cases where a series of data points are expected, like - XyChart - Scorecard's spark chart",
  ),
  'prometheusQuery?': type('string').describe('A query used to fetch time series with PromQL.'),
  'timeSeriesFilter?': TimeSeriesFilterSchema.describe('Filter parameters to fetch time series.'),
  'timeSeriesFilterRatio?': TimeSeriesFilterRatioSchema.describe(
    'Parameters to fetch a ratio between two time series filters.',
  ),
  'timeSeriesQueryLanguage?': type('string').describe(
    'A query used to fetch time series with MQL.',
  ),
  'unitOverride?': type('string').describe(
    'The unit of data contained in fetched time series. If non-empty, this unit will override any unit that accompanies fetched data. The format is the same as the unit (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.metricDescriptors) field in MetricDescriptor.',
  ),
}).describe(
  'TimeSeriesQuery collects the set of supported methods for querying time series data from the Stackdriver metrics API.',
)

export type TimeSeriesQuery = typeof TimeSeriesQuerySchema.infer

export const PieChartDataSetSchema = type({
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'A dimension is a structured label, class, or category for a set of measurements in your data.',
    ),
  'measures?': type(MeasureSchema)
    .array()
    .describe(
      'A measure is a measured value of a property in your data. For example, rainfall in inches, number of units sold, revenue gained, etc.',
    ),
  'minAlignmentPeriod?': type('string').describe(
    'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
  ),
  'sliceNameTemplate?': type('string').describe(
    "Optional. A template for the name of the slice. This name will be displayed in the legend and the tooltip of the pie chart. It replaces the auto-generated names for the slices. For example, if the template is set to ${resource.labels.zone}, the zone's value will be used for the name instead of the default name.",
  ),
  'timeSeriesQuery?': TimeSeriesQuerySchema.describe(
    'Required. The query for the PieChart. See, google.monitoring.dashboard.v1.TimeSeriesQuery.',
  ),
}).describe('Groups a time series query definition.')

export type PieChartDataSet = typeof PieChartDataSetSchema.infer

export const PieChartSchema = type({
  'chartType?': type("'PIE_CHART_TYPE_UNSPECIFIED' | 'PIE' | 'DONUT'").describe(
    'Required. Indicates the visualization type for the PieChart.',
  ),
  'dataSets?': type(PieChartDataSetSchema)
    .array()
    .describe("Required. The queries for the chart's data."),
  'showLabels?': type('boolean').describe(
    "Optional. Indicates whether or not the pie chart should show slices' labels",
  ),
}).describe('A widget that displays timeseries data as a pie or a donut.')

export type PieChart = typeof PieChartSchema.infer

export const GaugeViewSchema = type({
  'lowerBound?': type('number').describe(
    'The lower bound for this gauge chart. The value of the chart should always be greater than or equal to this.',
  ),
  'upperBound?': type('number').describe(
    'The upper bound for this gauge chart. The value of the chart should always be less than or equal to this.',
  ),
}).describe(
  "A gauge chart shows where the current value sits within a pre-defined range. The upper and lower bounds should define the possible range of values for the scorecard's query (inclusive).",
)

export type GaugeView = typeof GaugeViewSchema.infer

export const SparkChartViewSchema = type({
  'minAlignmentPeriod?': type('string').describe(
    'The lower bound on data point frequency in the chart implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes it would not make sense to fetch and align data at one minute intervals. This field is optional and exists only as a hint.',
  ),
  'sparkChartType?': type("'SPARK_CHART_TYPE_UNSPECIFIED' | 'SPARK_LINE' | 'SPARK_BAR'").describe(
    'Required. The type of sparkchart to show in this chartView.',
  ),
}).describe(
  "A sparkChart is a small chart suitable for inclusion in a table-cell or inline in text. This message contains the configuration for a sparkChart to show up on a Scorecard, showing recent trends of the scorecard's timeseries.",
)

export type SparkChartView = typeof SparkChartViewSchema.infer

export const ThresholdSchema = type({
  'color?': type("'COLOR_UNSPECIFIED' | 'YELLOW' | 'RED'").describe(
    'The state color for this threshold. Color is not allowed in a XyChart.',
  ),
  'direction?': type("'DIRECTION_UNSPECIFIED' | 'ABOVE' | 'BELOW'").describe(
    'The direction for the current threshold. Direction is not allowed in a XyChart.',
  ),
  'label?': type('string').describe('A label for the threshold.'),
  'targetAxis?': type("'TARGET_AXIS_UNSPECIFIED' | 'Y1' | 'Y2'").describe(
    'The target axis to use for plotting the threshold. Target axis is not allowed in a Scorecard.',
  ),
  'value?': type('number').describe(
    'The value of the threshold. The value should be defined in the native scale of the metric.',
  ),
}).describe('Defines a threshold for categorizing time series values.')

export type Threshold = typeof ThresholdSchema.infer

export const ScorecardSchema = type({
  'blankView?': EmptySchema.describe(
    'Will cause the Scorecard to show only the value, with no indicator to its value relative to its thresholds.',
  ),
  'gaugeView?': GaugeViewSchema.describe('Will cause the scorecard to show a gauge chart.'),
  'sparkChartView?': SparkChartViewSchema.describe(
    'Will cause the scorecard to show a spark chart.',
  ),
  'thresholds?': type(ThresholdSchema)
    .array()
    .describe(
      "The thresholds used to determine the state of the scorecard given the time series' current value. For an actual value x, the scorecard is in a danger state if x is less than or equal to a danger threshold that triggers below, or greater than or equal to a danger threshold that triggers above. Similarly, if x is above/below a warning threshold that triggers above/below, then the scorecard is in a warning state - unless x also puts it in a danger state. (Danger trumps warning.)As an example, consider a scorecard with the following four thresholds: { value: 90, category: 'DANGER', trigger: 'ABOVE', }, { value: 70, category: 'WARNING', trigger: 'ABOVE', }, { value: 10, category: 'DANGER', trigger: 'BELOW', }, { value: 20, category: 'WARNING', trigger: 'BELOW', } Then: values less than or equal to 10 would put the scorecard in a DANGER state, values greater than 10 but less than or equal to 20 a WARNING state, values strictly between 20 and 70 an OK state, values greater than or equal to 70 but less than 90 a WARNING state, and values greater than or equal to 90 a DANGER state.",
    ),
  'timeSeriesQuery?': TimeSeriesQuerySchema.describe(
    'Required. Fields for querying time series data from the Stackdriver metrics API.',
  ),
}).describe(
  'A widget showing the latest value of a metric, and how this value relates to one or more thresholds.',
)

export type Scorecard = typeof ScorecardSchema.infer

export const SectionHeaderSchema = type({
  'dividerBelow?': type('boolean').describe(
    'Whether to insert a divider below the section in the table of contents',
  ),
  'subtitle?': type('string').describe('The subtitle of the section'),
}).describe(
  'A widget that defines a new section header. Sections populate a table of contents and allow easier navigation of long-form content.',
)

export type SectionHeader = typeof SectionHeaderSchema.infer

export const SingleViewGroupSchema = type({}).describe(
  'A widget that groups the other widgets by using a dropdown menu. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
)

export type SingleViewGroup = typeof SingleViewGroupSchema.infer

export const TextStyleSchema = type({
  'backgroundColor?': type('string').describe(
    'The background color as a hex string. "#RRGGBB" or "#RGB"',
  ),
  'fontSize?': type(
    "'FONT_SIZE_UNSPECIFIED' | 'FS_EXTRA_SMALL' | 'FS_SMALL' | 'FS_MEDIUM' | 'FS_LARGE' | 'FS_EXTRA_LARGE'",
  ).describe(
    'Font sizes for both the title and content. The title will still be larger relative to the content.',
  ),
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'H_LEFT' | 'H_CENTER' | 'H_RIGHT'",
  ).describe('The horizontal alignment of both the title and content'),
  'padding?': type(
    "'PADDING_SIZE_UNSPECIFIED' | 'P_EXTRA_SMALL' | 'P_SMALL' | 'P_MEDIUM' | 'P_LARGE' | 'P_EXTRA_LARGE'",
  ).describe('The amount of padding around the widget'),
  'pointerLocation?': type(
    "'POINTER_LOCATION_UNSPECIFIED' | 'PL_TOP' | 'PL_RIGHT' | 'PL_BOTTOM' | 'PL_LEFT' | 'PL_TOP_LEFT' | 'PL_TOP_RIGHT' | 'PL_RIGHT_TOP' | 'PL_RIGHT_BOTTOM' | 'PL_BOTTOM_RIGHT' | 'PL_BOTTOM_LEFT' | 'PL_LEFT_BOTTOM' | 'PL_LEFT_TOP'",
  ).describe('The pointer location for this widget (also sometimes called a "tail")'),
  'textColor?': type('string').describe('The text color as a hex string. "#RRGGBB" or "#RGB"'),
  'verticalAlignment?': type(
    "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'V_TOP' | 'V_CENTER' | 'V_BOTTOM'",
  ).describe('The vertical alignment of both the title and content'),
}).describe('Properties that determine how the title and content are styled')

export type TextStyle = typeof TextStyleSchema.infer

export const TextSchema = type({
  'content?': type('string').describe('The text content to be displayed.'),
  'format?': type("'FORMAT_UNSPECIFIED' | 'MARKDOWN' | 'RAW'").describe(
    'How the text content is formatted.',
  ),
  'style?': TextStyleSchema.describe('How the text is styled'),
}).describe('A widget that displays textual content.')

export type Text = typeof TextSchema.infer

export const ColumnSettingsSchema = type({
  'column?': type('string').describe('Required. The id of the column.'),
  'visible?': type('boolean').describe(
    'Required. Whether the column should be visible on page load.',
  ),
}).describe("The persistent settings for a table's columns.")

export type ColumnSettings = typeof ColumnSettingsSchema.infer

export const TableDisplayOptionsSchema = type({
  'shownColumns?': type('string[]').describe(
    'Optional. This field is unused and has been replaced by TimeSeriesTable.column_settings',
  ),
}).describe('Table display options that can be reused.')

export type TableDisplayOptions = typeof TableDisplayOptionsSchema.infer

export const TableDataSetSchema = type({
  'minAlignmentPeriod?': type('string').describe(
    'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
  ),
  'tableDisplayOptions?': TableDisplayOptionsSchema.describe(
    'Optional. Table display options for configuring how the table is rendered.',
  ),
  'tableTemplate?': type('string').describe(
    'Optional. A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label\'s value i.e. "${resource.labels.project_id}."',
  ),
  'timeSeriesQuery?': TimeSeriesQuerySchema.describe(
    'Required. Fields for querying time series data from the Stackdriver metrics API.',
  ),
}).describe('Groups a time series query definition with table options.')

export type TableDataSet = typeof TableDataSetSchema.infer

export const TimeSeriesTableSchema = type({
  'columnSettings?': type(ColumnSettingsSchema)
    .array()
    .describe('Optional. The list of the persistent column settings for the table.'),
  'dataSets?': type(TableDataSetSchema)
    .array()
    .describe('Required. The data displayed in this table.'),
  'metricVisualization?': type("'METRIC_VISUALIZATION_UNSPECIFIED' | 'NUMBER' | 'BAR'").describe(
    'Optional. Store rendering strategy',
  ),
}).describe('A table that displays time series data.')

export type TimeSeriesTable = typeof TimeSeriesTableSchema.infer

export const DataSetSchema = type({
  'breakdowns?': type(BreakdownSchema)
    .array()
    .describe('Optional. The collection of breakdowns to be applied to the dataset.'),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe('Optional. A collection of dimension columns.'),
  'legendTemplate?': type('string').describe(
    "A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label's value.",
  ),
  'measures?': type(MeasureSchema).array().describe('Optional. A collection of measures.'),
  'minAlignmentPeriod?': type('string').describe(
    'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
  ),
  'plotType?': type(
    "'PLOT_TYPE_UNSPECIFIED' | 'LINE' | 'STACKED_AREA' | 'STACKED_BAR' | 'HEATMAP'",
  ).describe('How this data should be plotted on the chart.'),
  'targetAxis?': type("'TARGET_AXIS_UNSPECIFIED' | 'Y1' | 'Y2'").describe(
    'Optional. The target axis to use for plotting the metric.',
  ),
  'timeSeriesQuery?': TimeSeriesQuerySchema.describe(
    'Required. Fields for querying time series data from the Stackdriver metrics API.',
  ),
}).describe('Groups a time series query definition with charting options.')

export type DataSet = typeof DataSetSchema.infer

export const XyChartSchema = type({
  'chartOptions?': ChartOptionsSchema.describe('Display options for the chart.'),
  'dataSets?': type(DataSetSchema).array().describe('Required. The data displayed in this chart.'),
  'thresholds?': type(ThresholdSchema)
    .array()
    .describe('Threshold lines drawn horizontally across the chart.'),
  'timeshiftDuration?': type('string').describe(
    'The duration used to display a comparison chart. A comparison chart simultaneously shows values from two similar-length time periods (e.g., week-over-week metrics). The duration must be positive, and it can only be applied to charts with data sets of LINE plot type.',
  ),
  'xAxis?': AxisSchema.describe('The properties applied to the x-axis.'),
  'y2Axis?': AxisSchema.describe('The properties applied to the y2-axis.'),
  'yAxis?': AxisSchema.describe('The properties applied to the y-axis.'),
}).describe('A chart that displays data on a 2D (X and Y axes) plane.')

export type XyChart = typeof XyChartSchema.infer

export const WidgetSchema = type({
  'alertChart?': AlertChartSchema.describe('A chart of alert policy data.'),
  'blank?': EmptySchema.describe('A blank space.'),
  'collapsibleGroup?': CollapsibleGroupSchema.describe(
    'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
  ),
  'errorReportingPanel?': ErrorReportingPanelSchema.describe(
    'A widget that displays a list of error groups.',
  ),
  'id?': type('string').describe(
    'Optional. The widget id. Ids may be made up of alphanumerics, dashes and underscores. Widget ids are optional.',
  ),
  'incidentList?': IncidentListSchema.describe('A widget that shows list of incidents.'),
  'logsPanel?': LogsPanelSchema.describe('A widget that shows a stream of logs.'),
  'pieChart?': PieChartSchema.describe('A widget that displays timeseries data as a pie chart.'),
  'scorecard?': ScorecardSchema.describe('A scorecard summarizing time series data.'),
  'sectionHeader?': SectionHeaderSchema.describe(
    'A widget that defines a section header for easier navigation of the dashboard.',
  ),
  'singleViewGroup?': SingleViewGroupSchema.describe(
    'A widget that groups the other widgets by using a dropdown menu.',
  ),
  'text?': TextSchema.describe('A raw string or markdown displaying textual content.'),
  'timeSeriesTable?': TimeSeriesTableSchema.describe(
    'A widget that displays time series data in a tabular format.',
  ),
  'title?': type('string').describe('Optional. The title of the widget.'),
  'xyChart?': XyChartSchema.describe('A chart of time series data.'),
}).describe(
  'Widget contains a single dashboard component and configuration of how to present the component in the dashboard.',
)

export type Widget = typeof WidgetSchema.infer

export const ColumnSchema = type({
  'weight?': type('string').describe(
    'The relative weight of this column. The column weight is used to adjust the width of columns on the screen (relative to peers). Greater the weight, greater the width of the column on the screen. If omitted, a value of 1 is used while rendering.',
  ),
  'widgets?': type(WidgetSchema)
    .array()
    .describe('The display widgets arranged vertically in this column.'),
}).describe('Defines the layout properties and content for a column.')

export type Column = typeof ColumnSchema.infer

export const ColumnLayoutSchema = type({
  'columns?': type(ColumnSchema).array().describe('The columns of content to display.'),
}).describe(
  'A simplified layout that divides the available space into vertical columns and arranges a set of widgets vertically in each column.',
)

export type ColumnLayout = typeof ColumnLayoutSchema.infer

export const DashboardFilterSchema = type({
  'filterType?': type(
    "'FILTER_TYPE_UNSPECIFIED' | 'RESOURCE_LABEL' | 'METRIC_LABEL' | 'USER_METADATA_LABEL' | 'SYSTEM_METADATA_LABEL' | 'GROUP'",
  ).describe('The specified filter type'),
  'labelKey?': type('string').describe('Required. The key for the label'),
  'stringValue?': type('string').describe('A variable-length string value.'),
  'templateVariable?': type('string').describe(
    'The placeholder text that can be referenced in a filter string or MQL query. If omitted, the dashboard filter will be applied to all relevant widgets in the dashboard.',
  ),
}).describe('A filter to reduce the amount of data charted in relevant widgets.')

export type DashboardFilter = typeof DashboardFilterSchema.infer

export const GridLayoutSchema = type({
  'columns?': type('string').describe(
    "The number of columns into which the view's width is divided. If omitted or set to zero, a system default will be used while rendering.",
  ),
  'widgets?': type(WidgetSchema)
    .array()
    .describe('The informational elements that are arranged into the columns row-first.'),
}).describe(
  'A basic layout divides the available space into vertical columns of equal width and arranges a list of widgets using a row-first strategy.',
)

export type GridLayout = typeof GridLayoutSchema.infer

export const TileSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the tile, measured in grid blocks. Tiles must have a minimum height of 1.',
  ),
  'widget?': WidgetSchema.describe(
    'The informational widget contained in the tile. For example an XyChart.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the tile, measured in grid blocks. Tiles must have a minimum width of 1.',
  ),
  'xPos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-indexed position of the tile in grid blocks relative to the left edge of the grid. Tiles must be contained within the specified number of columns. x_pos cannot be negative.',
  ),
  'yPos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-indexed position of the tile in grid blocks relative to the top edge of the grid. y_pos cannot be negative.',
  ),
}).describe('A single tile in the mosaic. The placement and size of the tile are configurable.')

export type Tile = typeof TileSchema.infer

export const MosaicLayoutSchema = type({
  'columns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of columns in the mosaic grid. The number of columns must be between 1 and 12, inclusive.',
  ),
  'tiles?': type(TileSchema).array().describe('The tiles to display.'),
}).describe(
  'A mosaic layout divides the available space into a grid of blocks, and overlays the grid with tiles. Unlike GridLayout, tiles may span multiple grid blocks and can be placed at arbitrary locations in the grid.',
)

export type MosaicLayout = typeof MosaicLayoutSchema.infer

export const RowSchema = type({
  'weight?': type('string').describe(
    'The relative weight of this row. The row weight is used to adjust the height of rows on the screen (relative to peers). Greater the weight, greater the height of the row on the screen. If omitted, a value of 1 is used while rendering.',
  ),
  'widgets?': type(WidgetSchema)
    .array()
    .describe('The display widgets arranged horizontally in this row.'),
}).describe('Defines the layout properties and content for a row.')

export type Row = typeof RowSchema.infer

export const RowLayoutSchema = type({
  'rows?': type(RowSchema).array().describe('The rows of content to display.'),
}).describe(
  'A simplified layout that divides the available space into rows and arranges a set of widgets horizontally in each row.',
)

export type RowLayout = typeof RowLayoutSchema.infer

export const DashboardSchema = type({
  'columnLayout?': ColumnLayoutSchema.describe(
    'The content is divided into equally spaced columns and the widgets are arranged vertically.',
  ),
  'dashboardFilters?': type(DashboardFilterSchema)
    .array()
    .describe('Filters to reduce the amount of data charted based on the filter criteria.'),
  'displayName?': type('string').describe('Required. The mutable, human-readable name.'),
  'etag?': type('string').describe(
    'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
  ),
  'gridLayout?': GridLayoutSchema.describe(
    'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels applied to the dashboard'),
  'mosaicLayout?': MosaicLayoutSchema.describe(
    'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
  ),
  'name?': type('string').describe('Identifier. The resource name of the dashboard.'),
  'rowLayout?': RowLayoutSchema.describe(
    'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
  ),
}).describe(
  'A Google Stackdriver dashboard. Dashboards define the content and layout of pages in the Stackdriver web application.',
)

export type Dashboard = typeof DashboardSchema.infer

export const DroppedLabelsSchema = type({
  'label?': type({ '[string]': 'string' }).describe(
    'Map from label to its value, for all labels dropped in any aggregation.',
  ),
}).describe(
  'A set of (label, value) pairs that were removed from a Distribution time series during aggregation and then added as an attachment to a Distribution.Exemplar.The full label set for the exemplars is constructed by using the dropped pairs in combination with the label values that remain on the aggregated Distribution time series. The constructed full label set can be used to identify the specific entity, such as the instance or job, which might be contributing to a long-tail. However, with dropped labels, the storage requirements are reduced because only the aggregated distribution values for a large group of time series are stored.Note that there are no guarantees on ordering of the labels from exemplar-to-exemplar and from distribution-to-distribution in the same stream, and there may be duplicates. It is up to clients to resolve any ambiguities.',
)

export type DroppedLabels = typeof DroppedLabelsSchema.infer

export const OptionSchema = type({
  'name?': type('string').describe(
    'The option\'s name. For protobuf built-in options (options defined in descriptor.proto), this is the short name. For example, "map_entry". For custom options, it should be the fully-qualified name. For example, "google.api.http".',
  ),
  'value?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    "The option's value packed in an Any message. If the value is a primitive, the corresponding wrapper type defined in google/protobuf/wrappers.proto should be used. If the value is an enum, it should be stored as an int32 value using the google.protobuf.Int32Value type.",
  ),
}).describe(
  'A protocol buffer option, which can be attached to a message, field, enumeration, etc.',
)

export type Option = typeof OptionSchema.infer

export const FieldSchema = type({
  'cardinality?': type(
    "'CARDINALITY_UNKNOWN' | 'CARDINALITY_OPTIONAL' | 'CARDINALITY_REQUIRED' | 'CARDINALITY_REPEATED'",
  ).describe('The field cardinality.'),
  'defaultValue?': type('string').describe(
    'The string value of the default value of this field. Proto2 syntax only.',
  ),
  'jsonName?': type('string').describe('The field JSON name.'),
  'kind?': type
    .enumerated(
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
    )
    .describe('The field type.'),
  'name?': type('string').describe('The field name.'),
  'number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The field number.',
  ),
  'oneofIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the field type in Type.oneofs, for message or enumeration types. The first type has index 1; zero means the type is not in the list.',
  ),
  'options?': type(OptionSchema).array().describe('The protocol buffer options.'),
  'packed?': type('boolean').describe('Whether to use alternative packed wire representation.'),
  'typeUrl?': type('string').describe(
    'The field type URL, without the scheme, for message or enumeration types. Example: "type.googleapis.com/google.protobuf.Timestamp".',
  ),
}).describe('A single field of a message type.')

export type Field = typeof FieldSchema.infer

export const HttpBodySchema = type({
  'contentType?': type('string').describe(
    'The HTTP Content-Type header value specifying the content type of the body.',
  ),
  'data?': type('string').describe('The HTTP request/response body as raw binary.'),
  'extensions?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'Application specific response metadata. Must be set in the first response for streaming APIs.',
    ),
}).describe(
  "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page.This message can be used both in streaming and non-streaming API methods in the request as well as the response.It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body.Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
)

export type HttpBody = typeof HttpBodySchema.infer

export const ListDashboardsResponseSchema = type({
  'dashboards?': type(DashboardSchema).array().describe('The list of requested dashboards.'),
  'nextPageToken?': type('string').describe(
    'If there are more results than have been returned, then this field is set to a non-empty value. To see the additional results, use that value as page_token in the next call to this method.',
  ),
}).describe('The ListDashboards request.')

export type ListDashboardsResponse = typeof ListDashboardsResponseSchema.infer

export const MonitoredProjectSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time when this MonitoredProject was created.',
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
  ),
}).describe(
  'A project being monitored (https://cloud.google.com/monitoring/settings/multiple-projects#create-multi) by a Metrics Scope.',
)

export type MonitoredProject = typeof MonitoredProjectSchema.infer

export const MetricsScopeSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time when this Metrics Scope was created.',
  ),
  'monitoredProjects?': type(MonitoredProjectSchema)
    .array()
    .describe('Output only. The list of projects monitored by this Metrics Scope.'),
  'name?': type('string').describe(
    'Immutable. The resource name of the Monitoring Metrics Scope. On input, the resource name can be specified with the scoping project ID or number. On output, the resource name is specified with the scoping project number. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when this Metrics Scope record was last updated.',
  ),
}).describe(
  'Represents a Metrics Scope (https://cloud.google.com/monitoring/settings#concept-scope) in Cloud Monitoring, which specifies one or more Google projects and zero or more AWS accounts to monitor together.',
)

export type MetricsScope = typeof MetricsScopeSchema.infer

export const ListMetricsScopesByMonitoredProjectResponseSchema = type({
  'metricsScopes?': type(MetricsScopeSchema)
    .array()
    .describe(
      'A set of all metrics scopes that the specified monitored project has been added to.',
    ),
}).describe('Response for the ListMetricsScopesByMonitoredProject method.')

export type ListMetricsScopesByMonitoredProjectResponse =
  typeof ListMetricsScopesByMonitoredProjectResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal, successful response of the operation. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const OperationMetadataSchema = type({
  'createTime?': type('string').describe('The time when the batch request was received.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATED' | 'RUNNING' | 'DONE' | 'CANCELLED'").describe(
    'Current state of the batch operation.',
  ),
  'updateTime?': type('string').describe('The time when the operation result was last updated.'),
}).describe('Contains metadata for longrunning operation for the edit Metrics Scope endpoints.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const QueryExemplarsRequestSchema = type({
  'end?': type('string').describe(
    'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
  'query?': type('string').describe(
    'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
  ),
  'start?': type('string').describe(
    'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
}).describe(
  'QueryExemplarsRequest holds all parameters of the Prometheus upstream API for querying exemplars.',
)

export type QueryExemplarsRequest = typeof QueryExemplarsRequestSchema.infer

export const QueryInstantRequestSchema = type({
  'query?': type('string').describe(
    'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
  ),
  'time?': type('string').describe(
    'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
  'timeout?': type('string').describe(
    'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
  ),
}).describe(
  'QueryInstantRequest holds all parameters of the Prometheus upstream instant query API plus GCM specific parameters.',
)

export type QueryInstantRequest = typeof QueryInstantRequestSchema.infer

export const QueryLabelsRequestSchema = type({
  'end?': type('string').describe(
    'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
  'match?': type('string').describe(
    'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
  ),
  'start?': type('string').describe(
    'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
}).describe(
  'QueryLabelsRequest holds all parameters of the Prometheus upstream API for returning a list of label names.',
)

export type QueryLabelsRequest = typeof QueryLabelsRequestSchema.infer

export const QueryRangeRequestSchema = type({
  'end?': type('string').describe(
    'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
  'query?': type('string').describe(
    'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
  ),
  'start?': type('string').describe(
    'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
  'step?': type('string').describe(
    'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
  ),
  'timeout?': type('string').describe(
    'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
  ),
}).describe(
  'QueryRangeRequest holds all parameters of the Prometheus upstream range query API plus GCM specific parameters.',
)

export type QueryRangeRequest = typeof QueryRangeRequestSchema.infer

export const QuerySeriesRequestSchema = type({
  'end?': type('string').describe(
    'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
  'start?': type('string').describe(
    'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
  ),
}).describe('QuerySeries holds all parameters of the Prometheus upstream API for querying series.')

export type QuerySeriesRequest = typeof QuerySeriesRequestSchema.infer

export const SourceContextSchema = type({
  'fileName?': type('string').describe(
    'The path-qualified name of the .proto file that contained the associated protobuf element. For example: "google/protobuf/source_context.proto".',
  ),
}).describe(
  'SourceContext represents information about the source of a protobuf element, like the file in which it is defined.',
)

export type SourceContext = typeof SourceContextSchema.infer

export const SpanContextSchema = type({
  'spanName?': type('string').describe(
    'The resource name of the span. The format is: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] [TRACE_ID] is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array.[SPAN_ID] is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array.',
  ),
}).describe(
  'The context of a span. This is attached to an Exemplar in Distribution values during aggregation.It contains the name of a span with format: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] ',
)

export type SpanContext = typeof SpanContextSchema.infer

export const TypeSchema = type({
  'edition?': type('string').describe(
    'The source edition string, only valid when syntax is SYNTAX_EDITIONS.',
  ),
  'fields?': type(FieldSchema).array().describe('The list of fields.'),
  'name?': type('string').describe('The fully qualified message name.'),
  'oneofs?': type('string[]').describe(
    'The list of types appearing in oneof definitions in this type.',
  ),
  'options?': type(OptionSchema).array().describe('The protocol buffer options.'),
  'sourceContext?': SourceContextSchema.describe('The source context.'),
  'syntax?': type("'SYNTAX_PROTO2' | 'SYNTAX_PROTO3' | 'SYNTAX_EDITIONS'").describe(
    'The source syntax.',
  ),
}).describe('A protocol buffer message type.')

export type Type = typeof TypeSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'monitoredResourceContainer?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListMetricsScopesByMonitoredProjectResponseSchema['~standard'] },
  })

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DashboardSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DashboardSchema['~standard'] },
  response: { '~standard': DashboardSchema['~standard'] },
})

export const getV1NameLocationLocationPrometheusApiV1LabelLabelValuesHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', location: 'string', label: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'end?': 'string',
      'match?': 'string',
      'start?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1NameLocationLocationPrometheusApiV1LabelsHandler = defineHandler({
  param: { '~standard': type({ name: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QueryLabelsRequestSchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1NameLocationLocationPrometheusApiV1MetadataHandler = defineHandler({
  param: { '~standard': type({ name: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'limit?': 'string',
      'metric?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1NameLocationLocationPrometheusApiV1QueryHandler = defineHandler({
  param: { '~standard': type({ name: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QueryInstantRequestSchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1NameLocationLocationPrometheusApiV1QueryExemplarsHandler = defineHandler({
  param: { '~standard': type({ name: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QueryExemplarsRequestSchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1NameLocationLocationPrometheusApiV1QueryRangeHandler = defineHandler({
  param: { '~standard': type({ name: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QueryRangeRequestSchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1NameLocationLocationPrometheusApiV1SeriesHandler = defineHandler({
  param: { '~standard': type({ name: 'string', location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QuerySeriesRequestSchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1ParentDashboardsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDashboardsResponseSchema['~standard'] },
})

export const postV1ParentDashboardsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DashboardSchema['~standard'] },
  response: { '~standard': DashboardSchema['~standard'] },
})

export const postV1ParentProjectsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MonitoredProjectSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
