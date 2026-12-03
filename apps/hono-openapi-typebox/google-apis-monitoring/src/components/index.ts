import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AggregationSchema = Type.Object(
  {
    alignmentPeriod: Type.Optional(
      Type.String({
        description:
          'The alignment_period specifies a time interval, in seconds, that is used to divide the data in all the time series into consistent blocks of time. This will be done before the per-series aligner can be applied to the data.The value must be at least 60 seconds. If a per-series aligner other than ALIGN_NONE is specified, this field is required or an error is returned. If no per-series aligner is specified, or the aligner ALIGN_NONE is specified, then this field is ignored.The maximum value of the alignment_period is 2 years, or 104 weeks.',
      }),
    ),
    crossSeriesReducer: Type.Optional(
      Type.Union(
        [
          Type.Literal('REDUCE_NONE'),
          Type.Literal('REDUCE_MEAN'),
          Type.Literal('REDUCE_MIN'),
          Type.Literal('REDUCE_MAX'),
          Type.Literal('REDUCE_SUM'),
          Type.Literal('REDUCE_STDDEV'),
          Type.Literal('REDUCE_COUNT'),
          Type.Literal('REDUCE_COUNT_TRUE'),
          Type.Literal('REDUCE_COUNT_FALSE'),
          Type.Literal('REDUCE_FRACTION_TRUE'),
          Type.Literal('REDUCE_PERCENTILE_99'),
          Type.Literal('REDUCE_PERCENTILE_95'),
          Type.Literal('REDUCE_PERCENTILE_50'),
          Type.Literal('REDUCE_PERCENTILE_05'),
        ],
        {
          description:
            'The reduction operation to be used to combine time series into a single time series, where the value of each data point in the resulting series is a function of all the already aligned values in the input time series.Not all reducer operations can be applied to all time series. The valid choices depend on the metric_kind and the value_type of the original time series. Reduction can yield a time series with a different metric_kind or value_type than the input time series.Time series data must first be aligned (see per_series_aligner) in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified, and must not be ALIGN_NONE. An alignment_period must also be specified; otherwise, an error is returned.',
        },
      ),
    ),
    groupByFields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of fields to preserve when cross_series_reducer is specified. The group_by_fields determine how the time series are partitioned into subsets prior to applying the aggregation operation. Each subset contains time series that have the same value for each of the grouping fields. Each individual time series is a member of exactly one subset. The cross_series_reducer is applied to each subset of time series. It is not possible to reduce across different resource types, so this field implicitly contains resource.type. Fields not specified in group_by_fields are aggregated away. If group_by_fields is not specified and all the time series have the same resource type, then the time series are aggregated into a single output time series. If cross_series_reducer is not defined, this field is ignored.',
      }),
    ),
    perSeriesAligner: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALIGN_NONE'),
          Type.Literal('ALIGN_DELTA'),
          Type.Literal('ALIGN_RATE'),
          Type.Literal('ALIGN_INTERPOLATE'),
          Type.Literal('ALIGN_NEXT_OLDER'),
          Type.Literal('ALIGN_MIN'),
          Type.Literal('ALIGN_MAX'),
          Type.Literal('ALIGN_MEAN'),
          Type.Literal('ALIGN_COUNT'),
          Type.Literal('ALIGN_SUM'),
          Type.Literal('ALIGN_STDDEV'),
          Type.Literal('ALIGN_COUNT_TRUE'),
          Type.Literal('ALIGN_COUNT_FALSE'),
          Type.Literal('ALIGN_FRACTION_TRUE'),
          Type.Literal('ALIGN_PERCENTILE_99'),
          Type.Literal('ALIGN_PERCENTILE_95'),
          Type.Literal('ALIGN_PERCENTILE_50'),
          Type.Literal('ALIGN_PERCENTILE_05'),
          Type.Literal('ALIGN_PERCENT_CHANGE'),
        ],
        {
          description:
            'An Aligner describes how to bring the data points in a single time series into temporal alignment. Except for ALIGN_NONE, all alignments cause all the data points in an alignment_period to be mathematically grouped together, resulting in a single data point for each alignment_period with end timestamp at the end of the period.Not all alignment operations may be applied to all time series. The valid choices depend on the metric_kind and value_type of the original time series. Alignment can change the metric_kind or the value_type of the time series.Time series data must be aligned in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified and not equal to ALIGN_NONE and alignment_period must be specified; otherwise, an error is returned.',
        },
      ),
    ),
  },
  {
    ref: 'Aggregation',
    description:
      'Describes how to combine multiple time series to provide a different view of the data. Aggregation of time series is done in two steps. First, each time series in the set is aligned to the same time interval boundaries, then the set of time series is optionally reduced in number.Alignment consists of applying the per_series_aligner operation to each time series after its data has been divided into regular alignment_period time intervals. This process takes all of the data points in an alignment period, applies a mathematical transformation such as averaging, minimum, maximum, delta, etc., and converts them into a single data point per period.Reduction is when the aligned and transformed time series can optionally be combined, reducing the number of time series through similar mathematical transformations. Reduction involves applying a cross_series_reducer to all the time series, optionally sorting the time series into subsets with group_by_fields, and applying the reducer to each subset.The raw time series data can contain a huge amount of information from multiple sources. Alignment and reduction transforms this mass of data into a more manageable and representative collection of data, for example "the 95% latency across the average of all tasks in a cluster". This representative data can be more easily graphed and comprehended, and the individual time series data is still available for later drilldown. For more details, see Filtering and aggregation (https://cloud.google.com/monitoring/api/v3/aggregation).',
  },
)

export type Aggregation = Static<typeof AggregationSchema>

export const ParameterSchema = Type.Object(
  {
    doubleValue: Type.Optional(Type.Number({ description: 'A floating-point parameter value.' })),
    intValue: Type.Optional(Type.String({ description: 'An integer parameter value.' })),
  },
  {
    ref: 'Parameter',
    description:
      'Preview: Parameter value applied to the aggregation function. This is a preview feature and may be subject to change before final release.',
  },
)

export type Parameter = Static<typeof ParameterSchema>

export const AggregationFunctionSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(ParameterSchema, {
        description:
          'Optional. Parameters applied to the aggregation function. Only used for functions that require them.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The type of aggregation function, must be one of the following: "none" - no function. "percentile" - APPROX_QUANTILES() - 1 parameter numeric value "average" - AVG() "count" - COUNT() "count-distinct" - COUNT(DISTINCT) "count-distinct-approx" - APPROX_COUNT_DISTINCT() "max" - MAX() "min" - MIN() "sum" - SUM()',
      }),
    ),
  },
  {
    ref: 'AggregationFunction',
    description:
      'Preview: An identifier for an aggregation function. Aggregation functions are SQL functions that group or transform data from multiple points to a single point. This is a preview feature and may be subject to change before final release.',
  },
)

export type AggregationFunction = Static<typeof AggregationFunctionSchema>

export const AlertChartSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the alert policy. The format is: projects/[PROJECT_ID_OR_NUMBER]/alertPolicies/[ALERT_POLICY_ID] ',
      }),
    ),
  },
  { ref: 'AlertChart', description: 'A chart that displays alert policy data.' },
)

export type AlertChart = Static<typeof AlertChartSchema>

export const AxisSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The label of the axis.' })),
    scale: Type.Optional(
      Type.Union(
        [Type.Literal('SCALE_UNSPECIFIED'), Type.Literal('LINEAR'), Type.Literal('LOG10')],
        { description: 'The axis scale. By default, a linear scale is used.' },
      ),
    ),
  },
  { ref: 'Axis', description: 'A chart axis.' },
)

export type Axis = Static<typeof AxisSchema>

export const BreakdownSchema = Type.Object(
  {
    aggregationFunction: Type.Optional(AggregationFunctionSchema),
    column: Type.Optional(
      Type.String({
        description:
          'Required. The name of the column in the dataset containing the breakdown values.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Required. A limit to the number of breakdowns. If set to zero then all possible breakdowns are applied. The list of breakdowns is dependent on the value of the sort_order field.',
      }),
    ),
    sortOrder: Type.Optional(
      Type.Union(
        [
          Type.Literal('SORT_ORDER_UNSPECIFIED'),
          Type.Literal('SORT_ORDER_NONE'),
          Type.Literal('SORT_ORDER_ASCENDING'),
          Type.Literal('SORT_ORDER_DESCENDING'),
        ],
        {
          description: 'Required. The sort order is applied to the values of the breakdown column.',
        },
      ),
    ),
  },
  {
    ref: 'Breakdown',
    description:
      'Preview: A breakdown is an aggregation applied to the measures over a specified column. A breakdown can result in multiple series across a category for the provided measure. This is a preview feature and may be subject to change before final release.',
  },
)

export type Breakdown = Static<typeof BreakdownSchema>

export const ChartOptionsSchema = Type.Object(
  {
    displayHorizontal: Type.Optional(
      Type.Boolean({
        description:
          'Preview: Configures whether the charted values are shown on the horizontal or vertical axis. By default, values are represented the vertical axis. This is a preview feature and may be subject to change before final release.',
      }),
    ),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODE_UNSPECIFIED'),
          Type.Literal('COLOR'),
          Type.Literal('X_RAY'),
          Type.Literal('STATS'),
        ],
        { description: 'The chart mode.' },
      ),
    ),
  },
  { ref: 'ChartOptions', description: 'Options to control visual rendering of a chart.' },
)

export type ChartOptions = Static<typeof ChartOptionsSchema>

export const CollapsibleGroupSchema = Type.Object(
  {
    collapsed: Type.Optional(
      Type.Boolean({ description: 'The collapsed state of the widget on first page load.' }),
    ),
  },
  {
    ref: 'CollapsibleGroup',
    description:
      'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
  },
)

export type CollapsibleGroup = Static<typeof CollapsibleGroupSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ErrorReportingPanelSchema = Type.Object(
  {
    projectNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The resource name of the Google Cloud Platform project. Written as projects/{projectID} or projects/{projectNumber}, where {projectID} and {projectNumber} can be found in the Google Cloud console (https://support.google.com/cloud/answer/6158840).Examples: projects/my-project-123, projects/5551234.',
      }),
    ),
    services: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to version, which can be changed whenever new code is deployed.Contains the service name for error reports extracted from Google App Engine logs or default if the App Engine default service is used.',
      }),
    ),
    versions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
      }),
    ),
  },
  { ref: 'ErrorReportingPanel', description: 'A widget that displays a list of error groups.' },
)

export type ErrorReportingPanel = Static<typeof ErrorReportingPanelSchema>

export const MonitoredResourceSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Required. Values for all of the labels listed in the associated monitored resource descriptor. For example, Compute Engine VM instances use the labels "project_id", "instance_id", and "zone".',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The monitored resource type. This field must match the type field of a MonitoredResourceDescriptor object. For example, the type of a Compute Engine VM instance is gce_instance. For a list of types, see Monitoring resource types (https://cloud.google.com/monitoring/api/resources) and Logging resource types (https://cloud.google.com/logging/docs/api/v2/resource-list).',
      }),
    ),
  },
  {
    ref: 'MonitoredResource',
    description:
      'An object representing a resource that can be used for monitoring, logging, billing, or other purposes. Examples include virtual machine instances, databases, and storage devices such as disks. The type field identifies a MonitoredResourceDescriptor object that describes the resource\'s schema. Information in the labels field identifies the actual resource and its attributes according to the schema. For example, a particular Compute Engine VM instance could be represented by the following object, because the MonitoredResourceDescriptor for "gce_instance" has labels "project_id", "instance_id" and "zone": { "type": "gce_instance", "labels": { "project_id": "my-project", "instance_id": "12345678901234", "zone": "us-central1-a" }} ',
  },
)

export type MonitoredResource = Static<typeof MonitoredResourceSchema>

export const IncidentListSchema = Type.Object(
  {
    monitoredResources: Type.Optional(
      Type.Array(MonitoredResourceSchema, {
        description:
          "Optional. The monitored resource for which incidents are listed. The resource doesn't need to be fully specified. That is, you can specify the resource type but not the values of the resource labels. The resource type and labels are used for filtering.",
      }),
    ),
    policyNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. A list of alert policy names to filter the incident list by. Don't include the project ID prefix in the policy name. For example, use alertPolicies/utilization.",
      }),
    ),
  },
  { ref: 'IncidentList', description: 'A widget that displays a list of incidents' },
)

export type IncidentList = Static<typeof IncidentListSchema>

export const LogsPanelSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'A filter that chooses which log entries to return. See Advanced Logs Queries (https://cloud.google.com/logging/docs/view/advanced-queries). Only log entries that match the filter are returned. An empty filter matches all log entries.',
      }),
    ),
    resourceNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of logging resources to collect logs for. Currently only projects are supported. If empty, the widget will default to the host project.',
      }),
    ),
  },
  { ref: 'LogsPanel', description: 'A widget that displays a stream of log.' },
)

export type LogsPanel = Static<typeof LogsPanelSchema>

export const DimensionSchema = Type.Object(
  {
    column: Type.Optional(
      Type.String({
        description:
          'Required. The name of the column in the source SQL query that is used to chart the dimension.',
      }),
    ),
    columnType: Type.Optional(
      Type.String({
        description:
          'Optional. The type of the dimension column. This is relevant only if one of the bin_size fields is set. If it is empty, the type TIMESTAMP or INT64 will be assumed based on which bin_size field is set. If populated, this should be set to one of the following types: DATE, TIME, DATETIME, TIMESTAMP, BIGNUMERIC, INT64, NUMERIC, FLOAT64.',
      }),
    ),
    floatBinSize: Type.Optional(
      Type.Number({
        description:
          'Optional. float_bin_size is used when the column type used for a dimension is a floating point numeric column.',
      }),
    ),
    maxBinCount: Type.Optional(
      Type.Integer({
        description:
          'A limit to the number of bins generated. When 0 is specified, the maximum count is not enforced.',
      }),
    ),
    numericBinSize: Type.Optional(
      Type.Integer({
        description:
          'numeric_bin_size is used when the column type used for a dimension is numeric or string.',
      }),
    ),
    sortColumn: Type.Optional(
      Type.String({
        description:
          'The column name to sort on for binning. This column can be the same column as this dimension or any other column used as a measure in the results. If sort_order is set to NONE, then this value is not used.',
      }),
    ),
    sortOrder: Type.Optional(
      Type.Union(
        [
          Type.Literal('SORT_ORDER_UNSPECIFIED'),
          Type.Literal('SORT_ORDER_NONE'),
          Type.Literal('SORT_ORDER_ASCENDING'),
          Type.Literal('SORT_ORDER_DESCENDING'),
        ],
        { description: 'The sort order applied to the sort column.' },
      ),
    ),
    timeBinSize: Type.Optional(
      Type.String({
        description:
          'time_bin_size is used when the data type specified by column is a time type and the bin size is determined by a time duration. If column_type is DATE, this must be a whole value multiple of 1 day. If column_type is TIME, this must be less than or equal to 24 hours.',
      }),
    ),
  },
  {
    ref: 'Dimension',
    description:
      'A chart dimension. Dimensions are a structured label, class, or category for a set of measurements in your data.',
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const MeasureSchema = Type.Object(
  {
    aggregationFunction: Type.Optional(AggregationFunctionSchema),
    column: Type.Optional(
      Type.String({
        description: 'Required. The column name within in the dataset used for the measure.',
      }),
    ),
  },
  {
    ref: 'Measure',
    description:
      'A chart measure. Measures represent a measured property in your chart data such as rainfall in inches, number of units sold, revenue gained, etc.',
  },
)

export type Measure = Static<typeof MeasureSchema>

export const OpsAnalyticsQuerySchema = Type.Object(
  {
    sql: Type.Optional(
      Type.String({
        description: 'A SQL query to fetch time series, category series, or numeric series data.',
      }),
    ),
  },
  {
    ref: 'OpsAnalyticsQuery',
    description:
      'Preview: A query that produces an aggregated response and supporting data. This is a preview feature and may be subject to change before final release.',
  },
)

export type OpsAnalyticsQuery = Static<typeof OpsAnalyticsQuerySchema>

export const IntervalSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    ref: 'Interval',
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export type Interval = Static<typeof IntervalSchema>

export const PickTimeSeriesFilterSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.Union(
        [Type.Literal('DIRECTION_UNSPECIFIED'), Type.Literal('TOP'), Type.Literal('BOTTOM')],
        {
          description: 'How to use the ranking to select time series that pass through the filter.',
        },
      ),
    ),
    interval: Type.Optional(IntervalSchema),
    numTimeSeries: Type.Optional(
      Type.Integer({ description: 'How many time series to allow to pass through the filter.' }),
    ),
    rankingMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('METHOD_UNSPECIFIED'),
          Type.Literal('METHOD_MEAN'),
          Type.Literal('METHOD_MAX'),
          Type.Literal('METHOD_MIN'),
          Type.Literal('METHOD_SUM'),
          Type.Literal('METHOD_LATEST'),
        ],
        {
          description:
            'ranking_method is applied to each time series independently to produce the value which will be used to compare the time series to other time series.',
        },
      ),
    ),
  },
  {
    ref: 'PickTimeSeriesFilter',
    description:
      'Describes a ranking-based time series filter. Each input time series is ranked with an aligner. The filter will allow up to num_time_series time series to pass through it, selecting them based on the relative ranking.For example, if ranking_method is METHOD_MEAN,direction is BOTTOM, and num_time_series is 3, then the 3 times series with the lowest mean values will pass through the filter.',
  },
)

export type PickTimeSeriesFilter = Static<typeof PickTimeSeriesFilterSchema>

export const StatisticalTimeSeriesFilterSchema = Type.Object(
  {
    numTimeSeries: Type.Optional(Type.Integer({ description: 'How many time series to output.' })),
    rankingMethod: Type.Optional(
      Type.Union([Type.Literal('METHOD_UNSPECIFIED'), Type.Literal('METHOD_CLUSTER_OUTLIER')], {
        description:
          'rankingMethod is applied to a set of time series, and then the produced value for each individual time series is used to compare a given time series to others. These are methods that cannot be applied stream-by-stream, but rather require the full context of a request to evaluate time series.',
      }),
    ),
  },
  {
    ref: 'StatisticalTimeSeriesFilter',
    description:
      'A filter that ranks streams based on their statistical relation to other streams in a request. Note: This field is deprecated and completely ignored by the API.',
  },
)

export type StatisticalTimeSeriesFilter = Static<typeof StatisticalTimeSeriesFilterSchema>

export const TimeSeriesFilterSchema = Type.Object(
  {
    aggregation: Type.Optional(AggregationSchema),
    filter: Type.Optional(
      Type.String({
        description:
          'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
      }),
    ),
    pickTimeSeriesFilter: Type.Optional(PickTimeSeriesFilterSchema),
    secondaryAggregation: Type.Optional(AggregationSchema),
    statisticalTimeSeriesFilter: Type.Optional(StatisticalTimeSeriesFilterSchema),
  },
  {
    ref: 'TimeSeriesFilter',
    description:
      'A filter that defines a subset of time series data that is displayed in a widget. Time series data is fetched using the ListTimeSeries (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.timeSeries/list) method.',
  },
)

export type TimeSeriesFilter = Static<typeof TimeSeriesFilterSchema>

export const RatioPartSchema = Type.Object(
  {
    aggregation: Type.Optional(AggregationSchema),
    filter: Type.Optional(
      Type.String({
        description:
          'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
      }),
    ),
  },
  {
    ref: 'RatioPart',
    description:
      'Describes a query to build the numerator or denominator of a TimeSeriesFilterRatio.',
  },
)

export type RatioPart = Static<typeof RatioPartSchema>

export const TimeSeriesFilterRatioSchema = Type.Object(
  {
    denominator: Type.Optional(RatioPartSchema),
    numerator: Type.Optional(RatioPartSchema),
    pickTimeSeriesFilter: Type.Optional(PickTimeSeriesFilterSchema),
    secondaryAggregation: Type.Optional(AggregationSchema),
    statisticalTimeSeriesFilter: Type.Optional(StatisticalTimeSeriesFilterSchema),
  },
  {
    ref: 'TimeSeriesFilterRatio',
    description:
      'A pair of time series filters that define a ratio computation. The output time series is the pair-wise division of each aligned element from the numerator and denominator time series.',
  },
)

export type TimeSeriesFilterRatio = Static<typeof TimeSeriesFilterRatioSchema>

export const TimeSeriesQuerySchema = Type.Object(
  {
    opsAnalyticsQuery: Type.Optional(OpsAnalyticsQuerySchema),
    outputFullDuration: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If set, Cloud Monitoring will treat the full query duration as the alignment period so that there will be only 1 output value.*Note: This could override the configured alignment period except for the cases where a series of data points are expected, like - XyChart - Scorecard's spark chart",
      }),
    ),
    prometheusQuery: Type.Optional(
      Type.String({ description: 'A query used to fetch time series with PromQL.' }),
    ),
    timeSeriesFilter: Type.Optional(TimeSeriesFilterSchema),
    timeSeriesFilterRatio: Type.Optional(TimeSeriesFilterRatioSchema),
    timeSeriesQueryLanguage: Type.Optional(
      Type.String({ description: 'A query used to fetch time series with MQL.' }),
    ),
    unitOverride: Type.Optional(
      Type.String({
        description:
          'The unit of data contained in fetched time series. If non-empty, this unit will override any unit that accompanies fetched data. The format is the same as the unit (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.metricDescriptors) field in MetricDescriptor.',
      }),
    ),
  },
  {
    ref: 'TimeSeriesQuery',
    description:
      'TimeSeriesQuery collects the set of supported methods for querying time series data from the Stackdriver metrics API.',
  },
)

export type TimeSeriesQuery = Static<typeof TimeSeriesQuerySchema>

export const PieChartDataSetSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'A dimension is a structured label, class, or category for a set of measurements in your data.',
      }),
    ),
    measures: Type.Optional(
      Type.Array(MeasureSchema, {
        description:
          'A measure is a measured value of a property in your data. For example, rainfall in inches, number of units sold, revenue gained, etc.',
      }),
    ),
    minAlignmentPeriod: Type.Optional(
      Type.String({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      }),
    ),
    sliceNameTemplate: Type.Optional(
      Type.String({
        description:
          "Optional. A template for the name of the slice. This name will be displayed in the legend and the tooltip of the pie chart. It replaces the auto-generated names for the slices. For example, if the template is set to ${resource.labels.zone}, the zone's value will be used for the name instead of the default name.",
      }),
    ),
    timeSeriesQuery: Type.Optional(TimeSeriesQuerySchema),
  },
  { ref: 'PieChartDataSet', description: 'Groups a time series query definition.' },
)

export type PieChartDataSet = Static<typeof PieChartDataSetSchema>

export const PieChartSchema = Type.Object(
  {
    chartType: Type.Optional(
      Type.Union(
        [Type.Literal('PIE_CHART_TYPE_UNSPECIFIED'), Type.Literal('PIE'), Type.Literal('DONUT')],
        { description: 'Required. Indicates the visualization type for the PieChart.' },
      ),
    ),
    dataSets: Type.Optional(
      Type.Array(PieChartDataSetSchema, {
        description: "Required. The queries for the chart's data.",
      }),
    ),
    showLabels: Type.Optional(
      Type.Boolean({
        description: "Optional. Indicates whether or not the pie chart should show slices' labels",
      }),
    ),
  },
  { ref: 'PieChart', description: 'A widget that displays timeseries data as a pie or a donut.' },
)

export type PieChart = Static<typeof PieChartSchema>

export const GaugeViewSchema = Type.Object(
  {
    lowerBound: Type.Optional(
      Type.Number({
        description:
          'The lower bound for this gauge chart. The value of the chart should always be greater than or equal to this.',
      }),
    ),
    upperBound: Type.Optional(
      Type.Number({
        description:
          'The upper bound for this gauge chart. The value of the chart should always be less than or equal to this.',
      }),
    ),
  },
  {
    ref: 'GaugeView',
    description:
      "A gauge chart shows where the current value sits within a pre-defined range. The upper and lower bounds should define the possible range of values for the scorecard's query (inclusive).",
  },
)

export type GaugeView = Static<typeof GaugeViewSchema>

export const SparkChartViewSchema = Type.Object(
  {
    minAlignmentPeriod: Type.Optional(
      Type.String({
        description:
          'The lower bound on data point frequency in the chart implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes it would not make sense to fetch and align data at one minute intervals. This field is optional and exists only as a hint.',
      }),
    ),
    sparkChartType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPARK_CHART_TYPE_UNSPECIFIED'),
          Type.Literal('SPARK_LINE'),
          Type.Literal('SPARK_BAR'),
        ],
        { description: 'Required. The type of sparkchart to show in this chartView.' },
      ),
    ),
  },
  {
    ref: 'SparkChartView',
    description:
      "A sparkChart is a small chart suitable for inclusion in a table-cell or inline in text. This message contains the configuration for a sparkChart to show up on a Scorecard, showing recent trends of the scorecard's timeseries.",
  },
)

export type SparkChartView = Static<typeof SparkChartViewSchema>

export const ThresholdSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union([Type.Literal('COLOR_UNSPECIFIED'), Type.Literal('YELLOW'), Type.Literal('RED')], {
        description: 'The state color for this threshold. Color is not allowed in a XyChart.',
      }),
    ),
    direction: Type.Optional(
      Type.Union(
        [Type.Literal('DIRECTION_UNSPECIFIED'), Type.Literal('ABOVE'), Type.Literal('BELOW')],
        {
          description:
            'The direction for the current threshold. Direction is not allowed in a XyChart.',
        },
      ),
    ),
    label: Type.Optional(Type.String({ description: 'A label for the threshold.' })),
    targetAxis: Type.Optional(
      Type.Union(
        [Type.Literal('TARGET_AXIS_UNSPECIFIED'), Type.Literal('Y1'), Type.Literal('Y2')],
        {
          description:
            'The target axis to use for plotting the threshold. Target axis is not allowed in a Scorecard.',
        },
      ),
    ),
    value: Type.Optional(
      Type.Number({
        description:
          'The value of the threshold. The value should be defined in the native scale of the metric.',
      }),
    ),
  },
  { ref: 'Threshold', description: 'Defines a threshold for categorizing time series values.' },
)

export type Threshold = Static<typeof ThresholdSchema>

export const ScorecardSchema = Type.Object(
  {
    blankView: Type.Optional(EmptySchema),
    gaugeView: Type.Optional(GaugeViewSchema),
    sparkChartView: Type.Optional(SparkChartViewSchema),
    thresholds: Type.Optional(
      Type.Array(ThresholdSchema, {
        description:
          "The thresholds used to determine the state of the scorecard given the time series' current value. For an actual value x, the scorecard is in a danger state if x is less than or equal to a danger threshold that triggers below, or greater than or equal to a danger threshold that triggers above. Similarly, if x is above/below a warning threshold that triggers above/below, then the scorecard is in a warning state - unless x also puts it in a danger state. (Danger trumps warning.)As an example, consider a scorecard with the following four thresholds: { value: 90, category: 'DANGER', trigger: 'ABOVE', }, { value: 70, category: 'WARNING', trigger: 'ABOVE', }, { value: 10, category: 'DANGER', trigger: 'BELOW', }, { value: 20, category: 'WARNING', trigger: 'BELOW', } Then: values less than or equal to 10 would put the scorecard in a DANGER state, values greater than 10 but less than or equal to 20 a WARNING state, values strictly between 20 and 70 an OK state, values greater than or equal to 70 but less than 90 a WARNING state, and values greater than or equal to 90 a DANGER state.",
      }),
    ),
    timeSeriesQuery: Type.Optional(TimeSeriesQuerySchema),
  },
  {
    ref: 'Scorecard',
    description:
      'A widget showing the latest value of a metric, and how this value relates to one or more thresholds.',
  },
)

export type Scorecard = Static<typeof ScorecardSchema>

export const SectionHeaderSchema = Type.Object(
  {
    dividerBelow: Type.Optional(
      Type.Boolean({
        description: 'Whether to insert a divider below the section in the table of contents',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'The subtitle of the section' })),
  },
  {
    ref: 'SectionHeader',
    description:
      'A widget that defines a new section header. Sections populate a table of contents and allow easier navigation of long-form content.',
  },
)

export type SectionHeader = Static<typeof SectionHeaderSchema>

export const SingleViewGroupSchema = Type.Object(
  {},
  {
    ref: 'SingleViewGroup',
    description:
      'A widget that groups the other widgets by using a dropdown menu. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
  },
)

export type SingleViewGroup = Static<typeof SingleViewGroupSchema>

export const TextStyleSchema = Type.Object(
  {
    backgroundColor: Type.Optional(
      Type.String({ description: 'The background color as a hex string. "#RRGGBB" or "#RGB"' }),
    ),
    fontSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('FONT_SIZE_UNSPECIFIED'),
          Type.Literal('FS_EXTRA_SMALL'),
          Type.Literal('FS_SMALL'),
          Type.Literal('FS_MEDIUM'),
          Type.Literal('FS_LARGE'),
          Type.Literal('FS_EXTRA_LARGE'),
        ],
        {
          description:
            'Font sizes for both the title and content. The title will still be larger relative to the content.',
        },
      ),
    ),
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('H_LEFT'),
          Type.Literal('H_CENTER'),
          Type.Literal('H_RIGHT'),
        ],
        { description: 'The horizontal alignment of both the title and content' },
      ),
    ),
    padding: Type.Optional(
      Type.Union(
        [
          Type.Literal('PADDING_SIZE_UNSPECIFIED'),
          Type.Literal('P_EXTRA_SMALL'),
          Type.Literal('P_SMALL'),
          Type.Literal('P_MEDIUM'),
          Type.Literal('P_LARGE'),
          Type.Literal('P_EXTRA_LARGE'),
        ],
        { description: 'The amount of padding around the widget' },
      ),
    ),
    pointerLocation: Type.Optional(
      Type.Union(
        [
          Type.Literal('POINTER_LOCATION_UNSPECIFIED'),
          Type.Literal('PL_TOP'),
          Type.Literal('PL_RIGHT'),
          Type.Literal('PL_BOTTOM'),
          Type.Literal('PL_LEFT'),
          Type.Literal('PL_TOP_LEFT'),
          Type.Literal('PL_TOP_RIGHT'),
          Type.Literal('PL_RIGHT_TOP'),
          Type.Literal('PL_RIGHT_BOTTOM'),
          Type.Literal('PL_BOTTOM_RIGHT'),
          Type.Literal('PL_BOTTOM_LEFT'),
          Type.Literal('PL_LEFT_BOTTOM'),
          Type.Literal('PL_LEFT_TOP'),
        ],
        { description: 'The pointer location for this widget (also sometimes called a "tail")' },
      ),
    ),
    textColor: Type.Optional(
      Type.String({ description: 'The text color as a hex string. "#RRGGBB" or "#RGB"' }),
    ),
    verticalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('V_TOP'),
          Type.Literal('V_CENTER'),
          Type.Literal('V_BOTTOM'),
        ],
        { description: 'The vertical alignment of both the title and content' },
      ),
    ),
  },
  {
    ref: 'TextStyle',
    description: 'Properties that determine how the title and content are styled',
  },
)

export type TextStyle = Static<typeof TextStyleSchema>

export const TextSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The text content to be displayed.' })),
    format: Type.Optional(
      Type.Union(
        [Type.Literal('FORMAT_UNSPECIFIED'), Type.Literal('MARKDOWN'), Type.Literal('RAW')],
        { description: 'How the text content is formatted.' },
      ),
    ),
    style: Type.Optional(TextStyleSchema),
  },
  { ref: 'Text', description: 'A widget that displays textual content.' },
)

export type Text = Static<typeof TextSchema>

export const ColumnSettingsSchema = Type.Object(
  {
    column: Type.Optional(Type.String({ description: 'Required. The id of the column.' })),
    visible: Type.Optional(
      Type.Boolean({ description: 'Required. Whether the column should be visible on page load.' }),
    ),
  },
  { ref: 'ColumnSettings', description: "The persistent settings for a table's columns." },
)

export type ColumnSettings = Static<typeof ColumnSettingsSchema>

export const TableDisplayOptionsSchema = Type.Object(
  {
    shownColumns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. This field is unused and has been replaced by TimeSeriesTable.column_settings',
        deprecated: true,
      }),
    ),
  },
  { ref: 'TableDisplayOptions', description: 'Table display options that can be reused.' },
)

export type TableDisplayOptions = Static<typeof TableDisplayOptionsSchema>

export const TableDataSetSchema = Type.Object(
  {
    minAlignmentPeriod: Type.Optional(
      Type.String({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      }),
    ),
    tableDisplayOptions: Type.Optional(TableDisplayOptionsSchema),
    tableTemplate: Type.Optional(
      Type.String({
        description:
          'Optional. A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label\'s value i.e. "${resource.labels.project_id}."',
      }),
    ),
    timeSeriesQuery: Type.Optional(TimeSeriesQuerySchema),
  },
  { ref: 'TableDataSet', description: 'Groups a time series query definition with table options.' },
)

export type TableDataSet = Static<typeof TableDataSetSchema>

export const TimeSeriesTableSchema = Type.Object(
  {
    columnSettings: Type.Optional(
      Type.Array(ColumnSettingsSchema, {
        description: 'Optional. The list of the persistent column settings for the table.',
      }),
    ),
    dataSets: Type.Optional(
      Type.Array(TableDataSetSchema, {
        description: 'Required. The data displayed in this table.',
      }),
    ),
    metricVisualization: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_VISUALIZATION_UNSPECIFIED'),
          Type.Literal('NUMBER'),
          Type.Literal('BAR'),
        ],
        { description: 'Optional. Store rendering strategy' },
      ),
    ),
  },
  { ref: 'TimeSeriesTable', description: 'A table that displays time series data.' },
)

export type TimeSeriesTable = Static<typeof TimeSeriesTableSchema>

export const DataSetSchema = Type.Object(
  {
    breakdowns: Type.Optional(
      Type.Array(BreakdownSchema, {
        description: 'Optional. The collection of breakdowns to be applied to the dataset.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, { description: 'Optional. A collection of dimension columns.' }),
    ),
    legendTemplate: Type.Optional(
      Type.String({
        description:
          "A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label's value.",
      }),
    ),
    measures: Type.Optional(
      Type.Array(MeasureSchema, { description: 'Optional. A collection of measures.' }),
    ),
    minAlignmentPeriod: Type.Optional(
      Type.String({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      }),
    ),
    plotType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLOT_TYPE_UNSPECIFIED'),
          Type.Literal('LINE'),
          Type.Literal('STACKED_AREA'),
          Type.Literal('STACKED_BAR'),
          Type.Literal('HEATMAP'),
        ],
        { description: 'How this data should be plotted on the chart.' },
      ),
    ),
    targetAxis: Type.Optional(
      Type.Union(
        [Type.Literal('TARGET_AXIS_UNSPECIFIED'), Type.Literal('Y1'), Type.Literal('Y2')],
        { description: 'Optional. The target axis to use for plotting the metric.' },
      ),
    ),
    timeSeriesQuery: Type.Optional(TimeSeriesQuerySchema),
  },
  { ref: 'DataSet', description: 'Groups a time series query definition with charting options.' },
)

export type DataSet = Static<typeof DataSetSchema>

export const XyChartSchema = Type.Object(
  {
    chartOptions: Type.Optional(ChartOptionsSchema),
    dataSets: Type.Optional(
      Type.Array(DataSetSchema, { description: 'Required. The data displayed in this chart.' }),
    ),
    thresholds: Type.Optional(
      Type.Array(ThresholdSchema, {
        description: 'Threshold lines drawn horizontally across the chart.',
      }),
    ),
    timeshiftDuration: Type.Optional(
      Type.String({
        description:
          'The duration used to display a comparison chart. A comparison chart simultaneously shows values from two similar-length time periods (e.g., week-over-week metrics). The duration must be positive, and it can only be applied to charts with data sets of LINE plot type.',
      }),
    ),
    xAxis: Type.Optional(AxisSchema),
    y2Axis: Type.Optional(AxisSchema),
    yAxis: Type.Optional(AxisSchema),
  },
  { ref: 'XyChart', description: 'A chart that displays data on a 2D (X and Y axes) plane.' },
)

export type XyChart = Static<typeof XyChartSchema>

export const WidgetSchema = Type.Object(
  {
    alertChart: Type.Optional(AlertChartSchema),
    blank: Type.Optional(EmptySchema),
    collapsibleGroup: Type.Optional(CollapsibleGroupSchema),
    errorReportingPanel: Type.Optional(ErrorReportingPanelSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Optional. The widget id. Ids may be made up of alphanumerics, dashes and underscores. Widget ids are optional.',
      }),
    ),
    incidentList: Type.Optional(IncidentListSchema),
    logsPanel: Type.Optional(LogsPanelSchema),
    pieChart: Type.Optional(PieChartSchema),
    scorecard: Type.Optional(ScorecardSchema),
    sectionHeader: Type.Optional(SectionHeaderSchema),
    singleViewGroup: Type.Optional(SingleViewGroupSchema),
    text: Type.Optional(TextSchema),
    timeSeriesTable: Type.Optional(TimeSeriesTableSchema),
    title: Type.Optional(Type.String({ description: 'Optional. The title of the widget.' })),
    xyChart: Type.Optional(XyChartSchema),
  },
  {
    ref: 'Widget',
    description:
      'Widget contains a single dashboard component and configuration of how to present the component in the dashboard.',
  },
)

export type Widget = Static<typeof WidgetSchema>

export const ColumnSchema = Type.Object(
  {
    weight: Type.Optional(
      Type.String({
        description:
          'The relative weight of this column. The column weight is used to adjust the width of columns on the screen (relative to peers). Greater the weight, greater the width of the column on the screen. If omitted, a value of 1 is used while rendering.',
      }),
    ),
    widgets: Type.Optional(
      Type.Array(WidgetSchema, {
        description: 'The display widgets arranged vertically in this column.',
      }),
    ),
  },
  { ref: 'Column', description: 'Defines the layout properties and content for a column.' },
)

export type Column = Static<typeof ColumnSchema>

export const ColumnLayoutSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(ColumnSchema, { description: 'The columns of content to display.' }),
    ),
  },
  {
    ref: 'ColumnLayout',
    description:
      'A simplified layout that divides the available space into vertical columns and arranges a set of widgets vertically in each column.',
  },
)

export type ColumnLayout = Static<typeof ColumnLayoutSchema>

export const DashboardFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FILTER_TYPE_UNSPECIFIED'),
          Type.Literal('RESOURCE_LABEL'),
          Type.Literal('METRIC_LABEL'),
          Type.Literal('USER_METADATA_LABEL'),
          Type.Literal('SYSTEM_METADATA_LABEL'),
          Type.Literal('GROUP'),
        ],
        { description: 'The specified filter type' },
      ),
    ),
    labelKey: Type.Optional(Type.String({ description: 'Required. The key for the label' })),
    stringValue: Type.Optional(Type.String({ description: 'A variable-length string value.' })),
    templateVariable: Type.Optional(
      Type.String({
        description:
          'The placeholder text that can be referenced in a filter string or MQL query. If omitted, the dashboard filter will be applied to all relevant widgets in the dashboard.',
      }),
    ),
  },
  {
    ref: 'DashboardFilter',
    description: 'A filter to reduce the amount of data charted in relevant widgets.',
  },
)

export type DashboardFilter = Static<typeof DashboardFilterSchema>

export const GridLayoutSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.String({
        description:
          "The number of columns into which the view's width is divided. If omitted or set to zero, a system default will be used while rendering.",
      }),
    ),
    widgets: Type.Optional(
      Type.Array(WidgetSchema, {
        description: 'The informational elements that are arranged into the columns row-first.',
      }),
    ),
  },
  {
    ref: 'GridLayout',
    description:
      'A basic layout divides the available space into vertical columns of equal width and arranges a list of widgets using a row-first strategy.',
  },
)

export type GridLayout = Static<typeof GridLayoutSchema>

export const TileSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({
        description:
          'The height of the tile, measured in grid blocks. Tiles must have a minimum height of 1.',
      }),
    ),
    widget: Type.Optional(WidgetSchema),
    width: Type.Optional(
      Type.Integer({
        description:
          'The width of the tile, measured in grid blocks. Tiles must have a minimum width of 1.',
      }),
    ),
    xPos: Type.Optional(
      Type.Integer({
        description:
          'The zero-indexed position of the tile in grid blocks relative to the left edge of the grid. Tiles must be contained within the specified number of columns. x_pos cannot be negative.',
      }),
    ),
    yPos: Type.Optional(
      Type.Integer({
        description:
          'The zero-indexed position of the tile in grid blocks relative to the top edge of the grid. y_pos cannot be negative.',
      }),
    ),
  },
  {
    ref: 'Tile',
    description:
      'A single tile in the mosaic. The placement and size of the tile are configurable.',
  },
)

export type Tile = Static<typeof TileSchema>

export const MosaicLayoutSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Integer({
        description:
          'The number of columns in the mosaic grid. The number of columns must be between 1 and 12, inclusive.',
      }),
    ),
    tiles: Type.Optional(Type.Array(TileSchema, { description: 'The tiles to display.' })),
  },
  {
    ref: 'MosaicLayout',
    description:
      'A mosaic layout divides the available space into a grid of blocks, and overlays the grid with tiles. Unlike GridLayout, tiles may span multiple grid blocks and can be placed at arbitrary locations in the grid.',
  },
)

export type MosaicLayout = Static<typeof MosaicLayoutSchema>

export const RowSchema = Type.Object(
  {
    weight: Type.Optional(
      Type.String({
        description:
          'The relative weight of this row. The row weight is used to adjust the height of rows on the screen (relative to peers). Greater the weight, greater the height of the row on the screen. If omitted, a value of 1 is used while rendering.',
      }),
    ),
    widgets: Type.Optional(
      Type.Array(WidgetSchema, {
        description: 'The display widgets arranged horizontally in this row.',
      }),
    ),
  },
  { ref: 'Row', description: 'Defines the layout properties and content for a row.' },
)

export type Row = Static<typeof RowSchema>

export const RowLayoutSchema = Type.Object(
  {
    rows: Type.Optional(Type.Array(RowSchema, { description: 'The rows of content to display.' })),
  },
  {
    ref: 'RowLayout',
    description:
      'A simplified layout that divides the available space into rows and arranges a set of widgets horizontally in each row.',
  },
)

export type RowLayout = Static<typeof RowLayoutSchema>

export const DashboardSchema = Type.Object(
  {
    columnLayout: Type.Optional(ColumnLayoutSchema),
    dashboardFilters: Type.Optional(
      Type.Array(DashboardFilterSchema, {
        description: 'Filters to reduce the amount of data charted based on the filter criteria.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The mutable, human-readable name.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
      }),
    ),
    gridLayout: Type.Optional(GridLayoutSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels applied to the dashboard' }),
    ),
    mosaicLayout: Type.Optional(MosaicLayoutSchema),
    name: Type.Optional(
      Type.String({ description: 'Identifier. The resource name of the dashboard.' }),
    ),
    rowLayout: Type.Optional(RowLayoutSchema),
  },
  {
    ref: 'Dashboard',
    description:
      'A Google Stackdriver dashboard. Dashboards define the content and layout of pages in the Stackdriver web application.',
  },
)

export type Dashboard = Static<typeof DashboardSchema>

export const DroppedLabelsSchema = Type.Object(
  {
    label: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Map from label to its value, for all labels dropped in any aggregation.',
      }),
    ),
  },
  {
    ref: 'DroppedLabels',
    description:
      'A set of (label, value) pairs that were removed from a Distribution time series during aggregation and then added as an attachment to a Distribution.Exemplar.The full label set for the exemplars is constructed by using the dropped pairs in combination with the label values that remain on the aggregated Distribution time series. The constructed full label set can be used to identify the specific entity, such as the instance or job, which might be contributing to a long-tail. However, with dropped labels, the storage requirements are reduced because only the aggregated distribution values for a large group of time series are stored.Note that there are no guarantees on ordering of the labels from exemplar-to-exemplar and from distribution-to-distribution in the same stream, and there may be duplicates. It is up to clients to resolve any ambiguities.',
  },
)

export type DroppedLabels = Static<typeof DroppedLabelsSchema>

export const OptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The option\'s name. For protobuf built-in options (options defined in descriptor.proto), this is the short name. For example, "map_entry". For custom options, it should be the fully-qualified name. For example, "google.api.http".',
      }),
    ),
    value: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            "The option's value packed in an Any message. If the value is a primitive, the corresponding wrapper type defined in google/protobuf/wrappers.proto should be used. If the value is an enum, it should be stored as an int32 value using the google.protobuf.Int32Value type.",
        },
      ),
    ),
  },
  {
    ref: 'Option',
    description:
      'A protocol buffer option, which can be attached to a message, field, enumeration, etc.',
  },
)

export type Option = Static<typeof OptionSchema>

export const FieldSchema = Type.Object(
  {
    cardinality: Type.Optional(
      Type.Union(
        [
          Type.Literal('CARDINALITY_UNKNOWN'),
          Type.Literal('CARDINALITY_OPTIONAL'),
          Type.Literal('CARDINALITY_REQUIRED'),
          Type.Literal('CARDINALITY_REPEATED'),
        ],
        { description: 'The field cardinality.' },
      ),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description: 'The string value of the default value of this field. Proto2 syntax only.',
      }),
    ),
    jsonName: Type.Optional(Type.String({ description: 'The field JSON name.' })),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNKNOWN'),
          Type.Literal('TYPE_DOUBLE'),
          Type.Literal('TYPE_FLOAT'),
          Type.Literal('TYPE_INT64'),
          Type.Literal('TYPE_UINT64'),
          Type.Literal('TYPE_INT32'),
          Type.Literal('TYPE_FIXED64'),
          Type.Literal('TYPE_FIXED32'),
          Type.Literal('TYPE_BOOL'),
          Type.Literal('TYPE_STRING'),
          Type.Literal('TYPE_GROUP'),
          Type.Literal('TYPE_MESSAGE'),
          Type.Literal('TYPE_BYTES'),
          Type.Literal('TYPE_UINT32'),
          Type.Literal('TYPE_ENUM'),
          Type.Literal('TYPE_SFIXED32'),
          Type.Literal('TYPE_SFIXED64'),
          Type.Literal('TYPE_SINT32'),
          Type.Literal('TYPE_SINT64'),
        ],
        { description: 'The field type.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The field name.' })),
    number: Type.Optional(Type.Integer({ description: 'The field number.' })),
    oneofIndex: Type.Optional(
      Type.Integer({
        description:
          'The index of the field type in Type.oneofs, for message or enumeration types. The first type has index 1; zero means the type is not in the list.',
      }),
    ),
    options: Type.Optional(
      Type.Array(OptionSchema, { description: 'The protocol buffer options.' }),
    ),
    packed: Type.Optional(
      Type.Boolean({ description: 'Whether to use alternative packed wire representation.' }),
    ),
    typeUrl: Type.Optional(
      Type.String({
        description:
          'The field type URL, without the scheme, for message or enumeration types. Example: "type.googleapis.com/google.protobuf.Timestamp".',
      }),
    ),
  },
  { ref: 'Field', description: 'A single field of a message type.' },
)

export type Field = Static<typeof FieldSchema>

export const HttpBodySchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Application specific response metadata. Must be set in the first response for streaming APIs.',
        },
      ),
    ),
  },
  {
    ref: 'HttpBody',
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page.This message can be used both in streaming and non-streaming API methods in the request as well as the response.It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body.Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export type HttpBody = Static<typeof HttpBodySchema>

export const ListDashboardsResponseSchema = Type.Object(
  {
    dashboards: Type.Optional(
      Type.Array(DashboardSchema, { description: 'The list of requested dashboards.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more results than have been returned, then this field is set to a non-empty value. To see the additional results, use that value as page_token in the next call to this method.',
      }),
    ),
  },
  { ref: 'ListDashboardsResponse', description: 'The ListDashboards request.' },
)

export type ListDashboardsResponse = Static<typeof ListDashboardsResponseSchema>

export const MonitoredProjectSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when this MonitoredProject was created.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
      }),
    ),
  },
  {
    ref: 'MonitoredProject',
    description:
      'A project being monitored (https://cloud.google.com/monitoring/settings/multiple-projects#create-multi) by a Metrics Scope.',
  },
)

export type MonitoredProject = Static<typeof MonitoredProjectSchema>

export const MetricsScopeSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when this Metrics Scope was created.',
        readOnly: true,
      }),
    ),
    monitoredProjects: Type.Optional(
      Type.Array(MonitoredProjectSchema, {
        description: 'Output only. The list of projects monitored by this Metrics Scope.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the Monitoring Metrics Scope. On input, the resource name can be specified with the scoping project ID or number. On output, the resource name is specified with the scoping project number. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when this Metrics Scope record was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MetricsScope',
    description:
      'Represents a Metrics Scope (https://cloud.google.com/monitoring/settings#concept-scope) in Cloud Monitoring, which specifies one or more Google projects and zero or more AWS accounts to monitor together.',
  },
)

export type MetricsScope = Static<typeof MetricsScopeSchema>

export const ListMetricsScopesByMonitoredProjectResponseSchema = Type.Object(
  {
    metricsScopes: Type.Optional(
      Type.Array(MetricsScopeSchema, {
        description:
          'A set of all metrics scopes that the specified monitored project has been added to.',
      }),
    ),
  },
  {
    ref: 'ListMetricsScopesByMonitoredProjectResponse',
    description: 'Response for the ListMetricsScopesByMonitoredProject method.',
  },
)

export type ListMetricsScopesByMonitoredProjectResponse = Static<
  typeof ListMetricsScopesByMonitoredProjectResponseSchema
>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal, successful response of the operation. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was received.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Current state of the batch operation.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description:
      'Contains metadata for longrunning operation for the edit Metrics Scope endpoints.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const QueryExemplarsRequestSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
  },
  {
    ref: 'QueryExemplarsRequest',
    description:
      'QueryExemplarsRequest holds all parameters of the Prometheus upstream API for querying exemplars.',
  },
)

export type QueryExemplarsRequest = Static<typeof QueryExemplarsRequestSchema>

export const QueryInstantRequestSchema = Type.Object(
  {
    query: Type.Optional(
      Type.String({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      }),
    ),
    time: Type.Optional(
      Type.String({
        description:
          'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      }),
    ),
  },
  {
    ref: 'QueryInstantRequest',
    description:
      'QueryInstantRequest holds all parameters of the Prometheus upstream instant query API plus GCM specific parameters.',
  },
)

export type QueryInstantRequest = Static<typeof QueryInstantRequestSchema>

export const QueryLabelsRequestSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    match: Type.Optional(
      Type.String({
        description:
          'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
  },
  {
    ref: 'QueryLabelsRequest',
    description:
      'QueryLabelsRequest holds all parameters of the Prometheus upstream API for returning a list of label names.',
  },
)

export type QueryLabelsRequest = Static<typeof QueryLabelsRequestSchema>

export const QueryRangeRequestSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    step: Type.Optional(
      Type.String({
        description:
          'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      }),
    ),
  },
  {
    ref: 'QueryRangeRequest',
    description:
      'QueryRangeRequest holds all parameters of the Prometheus upstream range query API plus GCM specific parameters.',
  },
)

export type QueryRangeRequest = Static<typeof QueryRangeRequestSchema>

export const QuerySeriesRequestSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      }),
    ),
  },
  {
    ref: 'QuerySeriesRequest',
    description:
      'QuerySeries holds all parameters of the Prometheus upstream API for querying series.',
  },
)

export type QuerySeriesRequest = Static<typeof QuerySeriesRequestSchema>

export const SourceContextSchema = Type.Object(
  {
    fileName: Type.Optional(
      Type.String({
        description:
          'The path-qualified name of the .proto file that contained the associated protobuf element. For example: "google/protobuf/source_context.proto".',
      }),
    ),
  },
  {
    ref: 'SourceContext',
    description:
      'SourceContext represents information about the source of a protobuf element, like the file in which it is defined.',
  },
)

export type SourceContext = Static<typeof SourceContextSchema>

export const SpanContextSchema = Type.Object(
  {
    spanName: Type.Optional(
      Type.String({
        description:
          'The resource name of the span. The format is: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] [TRACE_ID] is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array.[SPAN_ID] is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array.',
      }),
    ),
  },
  {
    ref: 'SpanContext',
    description:
      'The context of a span. This is attached to an Exemplar in Distribution values during aggregation.It contains the name of a span with format: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] ',
  },
)

export type SpanContext = Static<typeof SpanContextSchema>

export const TypeSchema = Type.Object(
  {
    edition: Type.Optional(
      Type.String({
        description: 'The source edition string, only valid when syntax is SYNTAX_EDITIONS.',
      }),
    ),
    fields: Type.Optional(Type.Array(FieldSchema, { description: 'The list of fields.' })),
    name: Type.Optional(Type.String({ description: 'The fully qualified message name.' })),
    oneofs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of types appearing in oneof definitions in this type.',
      }),
    ),
    options: Type.Optional(
      Type.Array(OptionSchema, { description: 'The protocol buffer options.' }),
    ),
    sourceContext: Type.Optional(SourceContextSchema),
    syntax: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYNTAX_PROTO2'),
          Type.Literal('SYNTAX_PROTO3'),
          Type.Literal('SYNTAX_EDITIONS'),
        ],
        { description: 'The source syntax.' },
      ),
    ),
  },
  { ref: 'Type', description: 'A protocol buffer message type.' },
)

export type TypeType = Static<typeof TypeSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
