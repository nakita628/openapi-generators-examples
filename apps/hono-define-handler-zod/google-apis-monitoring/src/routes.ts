import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AggregationSchema = z
  .object({
    alignmentPeriod: z
      .string()
      .meta({
        description:
          'The alignment_period specifies a time interval, in seconds, that is used to divide the data in all the time series into consistent blocks of time. This will be done before the per-series aligner can be applied to the data.The value must be at least 60 seconds. If a per-series aligner other than ALIGN_NONE is specified, this field is required or an error is returned. If no per-series aligner is specified, or the aligner ALIGN_NONE is specified, then this field is ignored.The maximum value of the alignment_period is 2 years, or 104 weeks.',
      })
      .exactOptional(),
    crossSeriesReducer: z
      .enum([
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
      ])
      .meta({
        description:
          'The reduction operation to be used to combine time series into a single time series, where the value of each data point in the resulting series is a function of all the already aligned values in the input time series.Not all reducer operations can be applied to all time series. The valid choices depend on the metric_kind and the value_type of the original time series. Reduction can yield a time series with a different metric_kind or value_type than the input time series.Time series data must first be aligned (see per_series_aligner) in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified, and must not be ALIGN_NONE. An alignment_period must also be specified; otherwise, an error is returned.',
      })
      .exactOptional(),
    groupByFields: z
      .array(z.string())
      .meta({
        description:
          'The set of fields to preserve when cross_series_reducer is specified. The group_by_fields determine how the time series are partitioned into subsets prior to applying the aggregation operation. Each subset contains time series that have the same value for each of the grouping fields. Each individual time series is a member of exactly one subset. The cross_series_reducer is applied to each subset of time series. It is not possible to reduce across different resource types, so this field implicitly contains resource.type. Fields not specified in group_by_fields are aggregated away. If group_by_fields is not specified and all the time series have the same resource type, then the time series are aggregated into a single output time series. If cross_series_reducer is not defined, this field is ignored.',
      })
      .exactOptional(),
    perSeriesAligner: z
      .enum([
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
      ])
      .meta({
        description:
          'An Aligner describes how to bring the data points in a single time series into temporal alignment. Except for ALIGN_NONE, all alignments cause all the data points in an alignment_period to be mathematically grouped together, resulting in a single data point for each alignment_period with end timestamp at the end of the period.Not all alignment operations may be applied to all time series. The valid choices depend on the metric_kind and value_type of the original time series. Alignment can change the metric_kind or the value_type of the time series.Time series data must be aligned in order to perform cross-time series reduction. If cross_series_reducer is specified, then per_series_aligner must be specified and not equal to ALIGN_NONE and alignment_period must be specified; otherwise, an error is returned.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes how to combine multiple time series to provide a different view of the data. Aggregation of time series is done in two steps. First, each time series in the set is aligned to the same time interval boundaries, then the set of time series is optionally reduced in number.Alignment consists of applying the per_series_aligner operation to each time series after its data has been divided into regular alignment_period time intervals. This process takes all of the data points in an alignment period, applies a mathematical transformation such as averaging, minimum, maximum, delta, etc., and converts them into a single data point per period.Reduction is when the aligned and transformed time series can optionally be combined, reducing the number of time series through similar mathematical transformations. Reduction involves applying a cross_series_reducer to all the time series, optionally sorting the time series into subsets with group_by_fields, and applying the reducer to each subset.The raw time series data can contain a huge amount of information from multiple sources. Alignment and reduction transforms this mass of data into a more manageable and representative collection of data, for example "the 95% latency across the average of all tasks in a cluster". This representative data can be more easily graphed and comprehended, and the individual time series data is still available for later drilldown. For more details, see Filtering and aggregation (https://cloud.google.com/monitoring/api/v3/aggregation).',
  })

export type Aggregation = z.infer<typeof AggregationSchema>

export const ParameterSchema = z
  .object({
    doubleValue: z
      .number()
      .meta({ description: 'A floating-point parameter value.' })
      .exactOptional(),
    intValue: z.string().meta({ description: 'An integer parameter value.' }).exactOptional(),
  })
  .meta({
    description:
      'Preview: Parameter value applied to the aggregation function. This is a preview feature and may be subject to change before final release.',
  })

export type Parameter = z.infer<typeof ParameterSchema>

export const AggregationFunctionSchema = z
  .object({
    parameters: z
      .array(ParameterSchema)
      .meta({
        description:
          'Optional. Parameters applied to the aggregation function. Only used for functions that require them.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The type of aggregation function, must be one of the following: "none" - no function. "percentile" - APPROX_QUANTILES() - 1 parameter numeric value "average" - AVG() "count" - COUNT() "count-distinct" - COUNT(DISTINCT) "count-distinct-approx" - APPROX_COUNT_DISTINCT() "max" - MAX() "min" - MIN() "sum" - SUM()',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Preview: An identifier for an aggregation function. Aggregation functions are SQL functions that group or transform data from multiple points to a single point. This is a preview feature and may be subject to change before final release.',
  })

export type AggregationFunction = z.infer<typeof AggregationFunctionSchema>

export const AlertChartSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the alert policy. The format is: projects/[PROJECT_ID_OR_NUMBER]/alertPolicies/[ALERT_POLICY_ID] ',
      })
      .exactOptional(),
  })
  .meta({ description: 'A chart that displays alert policy data.' })

export type AlertChart = z.infer<typeof AlertChartSchema>

export const AxisSchema = z
  .object({
    label: z.string().meta({ description: 'The label of the axis.' }).exactOptional(),
    scale: z
      .enum(['SCALE_UNSPECIFIED', 'LINEAR', 'LOG10'])
      .meta({ description: 'The axis scale. By default, a linear scale is used.' })
      .exactOptional(),
  })
  .meta({ description: 'A chart axis.' })

export type Axis = z.infer<typeof AxisSchema>

export const BreakdownSchema = z
  .object({
    aggregationFunction: AggregationFunctionSchema.meta({
      description:
        'Required. The Aggregation function is applied across all data in each breakdown created.',
    }).exactOptional(),
    column: z
      .string()
      .meta({
        description:
          'Required. The name of the column in the dataset containing the breakdown values.',
      })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'Required. A limit to the number of breakdowns. If set to zero then all possible breakdowns are applied. The list of breakdowns is dependent on the value of the sort_order field.',
      })
      .exactOptional(),
    sortOrder: z
      .enum([
        'SORT_ORDER_UNSPECIFIED',
        'SORT_ORDER_NONE',
        'SORT_ORDER_ASCENDING',
        'SORT_ORDER_DESCENDING',
      ])
      .meta({
        description: 'Required. The sort order is applied to the values of the breakdown column.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Preview: A breakdown is an aggregation applied to the measures over a specified column. A breakdown can result in multiple series across a category for the provided measure. This is a preview feature and may be subject to change before final release.',
  })

export type Breakdown = z.infer<typeof BreakdownSchema>

export const ChartOptionsSchema = z
  .object({
    displayHorizontal: z
      .boolean()
      .meta({
        description:
          'Preview: Configures whether the charted values are shown on the horizontal or vertical axis. By default, values are represented the vertical axis. This is a preview feature and may be subject to change before final release.',
      })
      .exactOptional(),
    mode: z
      .enum(['MODE_UNSPECIFIED', 'COLOR', 'X_RAY', 'STATS'])
      .meta({ description: 'The chart mode.' })
      .exactOptional(),
  })
  .meta({ description: 'Options to control visual rendering of a chart.' })

export type ChartOptions = z.infer<typeof ChartOptionsSchema>

export const CollapsibleGroupSchema = z
  .object({
    collapsed: z
      .boolean()
      .meta({ description: 'The collapsed state of the widget on first page load.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
  })

export type CollapsibleGroup = z.infer<typeof CollapsibleGroupSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ErrorReportingPanelSchema = z
  .object({
    projectNames: z
      .array(z.string())
      .meta({
        description:
          'The resource name of the Google Cloud Platform project. Written as projects/{projectID} or projects/{projectNumber}, where {projectID} and {projectNumber} can be found in the Google Cloud console (https://support.google.com/cloud/answer/6158840).Examples: projects/my-project-123, projects/5551234.',
      })
      .exactOptional(),
    services: z
      .array(z.string())
      .meta({
        description:
          'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to version, which can be changed whenever new code is deployed.Contains the service name for error reports extracted from Google App Engine logs or default if the App Engine default service is used.',
      })
      .exactOptional(),
    versions: z
      .array(z.string())
      .meta({
        description:
          'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A widget that displays a list of error groups.' })

export type ErrorReportingPanel = z.infer<typeof ErrorReportingPanelSchema>

export const MonitoredResourceSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Required. Values for all of the labels listed in the associated monitored resource descriptor. For example, Compute Engine VM instances use the labels "project_id", "instance_id", and "zone".',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The monitored resource type. This field must match the type field of a MonitoredResourceDescriptor object. For example, the type of a Compute Engine VM instance is gce_instance. For a list of types, see Monitoring resource types (https://cloud.google.com/monitoring/api/resources) and Logging resource types (https://cloud.google.com/logging/docs/api/v2/resource-list).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing a resource that can be used for monitoring, logging, billing, or other purposes. Examples include virtual machine instances, databases, and storage devices such as disks. The type field identifies a MonitoredResourceDescriptor object that describes the resource\'s schema. Information in the labels field identifies the actual resource and its attributes according to the schema. For example, a particular Compute Engine VM instance could be represented by the following object, because the MonitoredResourceDescriptor for "gce_instance" has labels "project_id", "instance_id" and "zone": { "type": "gce_instance", "labels": { "project_id": "my-project", "instance_id": "12345678901234", "zone": "us-central1-a" }} ',
  })

export type MonitoredResource = z.infer<typeof MonitoredResourceSchema>

export const IncidentListSchema = z
  .object({
    monitoredResources: z
      .array(MonitoredResourceSchema)
      .meta({
        description:
          "Optional. The monitored resource for which incidents are listed. The resource doesn't need to be fully specified. That is, you can specify the resource type but not the values of the resource labels. The resource type and labels are used for filtering.",
      })
      .exactOptional(),
    policyNames: z
      .array(z.string())
      .meta({
        description:
          "Optional. A list of alert policy names to filter the incident list by. Don't include the project ID prefix in the policy name. For example, use alertPolicies/utilization.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A widget that displays a list of incidents' })

export type IncidentList = z.infer<typeof IncidentListSchema>

export const LogsPanelSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'A filter that chooses which log entries to return. See Advanced Logs Queries (https://cloud.google.com/logging/docs/view/advanced-queries). Only log entries that match the filter are returned. An empty filter matches all log entries.',
      })
      .exactOptional(),
    resourceNames: z
      .array(z.string())
      .meta({
        description:
          'The names of logging resources to collect logs for. Currently only projects are supported. If empty, the widget will default to the host project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A widget that displays a stream of log.' })

export type LogsPanel = z.infer<typeof LogsPanelSchema>

export const DimensionSchema = z
  .object({
    column: z
      .string()
      .meta({
        description:
          'Required. The name of the column in the source SQL query that is used to chart the dimension.',
      })
      .exactOptional(),
    columnType: z
      .string()
      .meta({
        description:
          'Optional. The type of the dimension column. This is relevant only if one of the bin_size fields is set. If it is empty, the type TIMESTAMP or INT64 will be assumed based on which bin_size field is set. If populated, this should be set to one of the following types: DATE, TIME, DATETIME, TIMESTAMP, BIGNUMERIC, INT64, NUMERIC, FLOAT64.',
      })
      .exactOptional(),
    floatBinSize: z
      .number()
      .meta({
        description:
          'Optional. float_bin_size is used when the column type used for a dimension is a floating point numeric column.',
      })
      .exactOptional(),
    maxBinCount: z
      .int32()
      .meta({
        description:
          'A limit to the number of bins generated. When 0 is specified, the maximum count is not enforced.',
      })
      .exactOptional(),
    numericBinSize: z
      .int32()
      .meta({
        description:
          'numeric_bin_size is used when the column type used for a dimension is numeric or string.',
      })
      .exactOptional(),
    sortColumn: z
      .string()
      .meta({
        description:
          'The column name to sort on for binning. This column can be the same column as this dimension or any other column used as a measure in the results. If sort_order is set to NONE, then this value is not used.',
      })
      .exactOptional(),
    sortOrder: z
      .enum([
        'SORT_ORDER_UNSPECIFIED',
        'SORT_ORDER_NONE',
        'SORT_ORDER_ASCENDING',
        'SORT_ORDER_DESCENDING',
      ])
      .meta({ description: 'The sort order applied to the sort column.' })
      .exactOptional(),
    timeBinSize: z
      .string()
      .meta({
        description:
          'time_bin_size is used when the data type specified by column is a time type and the bin size is determined by a time duration. If column_type is DATE, this must be a whole value multiple of 1 day. If column_type is TIME, this must be less than or equal to 24 hours.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A chart dimension. Dimensions are a structured label, class, or category for a set of measurements in your data.',
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const MeasureSchema = z
  .object({
    aggregationFunction: AggregationFunctionSchema.meta({
      description:
        'Required. The aggregation function applied to the input column. This must not be set to "none" unless binning is disabled on the dimension. The aggregation function is used to group points on the dimension bins.',
    }).exactOptional(),
    column: z
      .string()
      .meta({
        description: 'Required. The column name within in the dataset used for the measure.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A chart measure. Measures represent a measured property in your chart data such as rainfall in inches, number of units sold, revenue gained, etc.',
  })

export type Measure = z.infer<typeof MeasureSchema>

export const OpsAnalyticsQuerySchema = z
  .object({
    sql: z
      .string()
      .meta({
        description: 'A SQL query to fetch time series, category series, or numeric series data.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Preview: A query that produces an aggregated response and supporting data. This is a preview feature and may be subject to change before final release.',
  })

export type OpsAnalyticsQuery = z.infer<typeof OpsAnalyticsQuerySchema>

export const IntervalSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  })

export type Interval = z.infer<typeof IntervalSchema>

export const PickTimeSeriesFilterSchema = z
  .object({
    direction: z
      .enum(['DIRECTION_UNSPECIFIED', 'TOP', 'BOTTOM'])
      .meta({
        description: 'How to use the ranking to select time series that pass through the filter.',
      })
      .exactOptional(),
    interval: IntervalSchema.meta({
      description: 'Select the top N streams/time series within this time interval',
    }).exactOptional(),
    numTimeSeries: z
      .int32()
      .meta({ description: 'How many time series to allow to pass through the filter.' })
      .exactOptional(),
    rankingMethod: z
      .enum([
        'METHOD_UNSPECIFIED',
        'METHOD_MEAN',
        'METHOD_MAX',
        'METHOD_MIN',
        'METHOD_SUM',
        'METHOD_LATEST',
      ])
      .meta({
        description:
          'ranking_method is applied to each time series independently to produce the value which will be used to compare the time series to other time series.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a ranking-based time series filter. Each input time series is ranked with an aligner. The filter will allow up to num_time_series time series to pass through it, selecting them based on the relative ranking.For example, if ranking_method is METHOD_MEAN,direction is BOTTOM, and num_time_series is 3, then the 3 times series with the lowest mean values will pass through the filter.',
  })

export type PickTimeSeriesFilter = z.infer<typeof PickTimeSeriesFilterSchema>

export const StatisticalTimeSeriesFilterSchema = z
  .object({
    numTimeSeries: z
      .int32()
      .meta({ description: 'How many time series to output.' })
      .exactOptional(),
    rankingMethod: z
      .enum(['METHOD_UNSPECIFIED', 'METHOD_CLUSTER_OUTLIER'])
      .meta({
        description:
          'rankingMethod is applied to a set of time series, and then the produced value for each individual time series is used to compare a given time series to others. These are methods that cannot be applied stream-by-stream, but rather require the full context of a request to evaluate time series.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A filter that ranks streams based on their statistical relation to other streams in a request. Note: This field is deprecated and completely ignored by the API.',
  })

export type StatisticalTimeSeriesFilter = z.infer<typeof StatisticalTimeSeriesFilterSchema>

export const TimeSeriesFilterSchema = z
  .object({
    aggregation: AggregationSchema.meta({
      description:
        'By default, the raw time series data is returned. Use this field to combine multiple time series for different views of the data.',
    }).exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
      })
      .exactOptional(),
    pickTimeSeriesFilter: PickTimeSeriesFilterSchema.meta({
      description: 'Ranking based time series filter.',
    }).exactOptional(),
    secondaryAggregation: AggregationSchema.meta({
      description: 'Apply a second aggregation after aggregation is applied.',
    }).exactOptional(),
    statisticalTimeSeriesFilter: StatisticalTimeSeriesFilterSchema.meta({
      description:
        'Statistics based time series filter. Note: This field is deprecated and completely ignored by the API.',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'A filter that defines a subset of time series data that is displayed in a widget. Time series data is fetched using the ListTimeSeries (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.timeSeries/list) method.',
  })

export type TimeSeriesFilter = z.infer<typeof TimeSeriesFilterSchema>

export const RatioPartSchema = z
  .object({
    aggregation: AggregationSchema.meta({
      description:
        'By default, the raw time series data is returned. Use this field to combine multiple time series for different views of the data.',
    }).exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'Required. The monitoring filter (https://cloud.google.com/monitoring/api/v3/filters) that identifies the metric types, resources, and projects to query.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a query to build the numerator or denominator of a TimeSeriesFilterRatio.',
  })

export type RatioPart = z.infer<typeof RatioPartSchema>

export const TimeSeriesFilterRatioSchema = z
  .object({
    denominator: RatioPartSchema.meta({
      description: 'The denominator of the ratio.',
    }).exactOptional(),
    numerator: RatioPartSchema.meta({ description: 'The numerator of the ratio.' }).exactOptional(),
    pickTimeSeriesFilter: PickTimeSeriesFilterSchema.meta({
      description: 'Ranking based time series filter.',
    }).exactOptional(),
    secondaryAggregation: AggregationSchema.meta({
      description: 'Apply a second aggregation after the ratio is computed.',
    }).exactOptional(),
    statisticalTimeSeriesFilter: StatisticalTimeSeriesFilterSchema.meta({
      description:
        'Statistics based time series filter. Note: This field is deprecated and completely ignored by the API.',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'A pair of time series filters that define a ratio computation. The output time series is the pair-wise division of each aligned element from the numerator and denominator time series.',
  })

export type TimeSeriesFilterRatio = z.infer<typeof TimeSeriesFilterRatioSchema>

export const TimeSeriesQuerySchema = z
  .object({
    opsAnalyticsQuery: OpsAnalyticsQuerySchema.meta({
      description:
        'Preview: A query used to fetch a time series, category series, or numeric series with SQL. This is a preview feature and may be subject to change before final release.',
    }).exactOptional(),
    outputFullDuration: z
      .boolean()
      .meta({
        description:
          "Optional. If set, Cloud Monitoring will treat the full query duration as the alignment period so that there will be only 1 output value.*Note: This could override the configured alignment period except for the cases where a series of data points are expected, like - XyChart - Scorecard's spark chart",
      })
      .exactOptional(),
    prometheusQuery: z
      .string()
      .meta({ description: 'A query used to fetch time series with PromQL.' })
      .exactOptional(),
    timeSeriesFilter: TimeSeriesFilterSchema.meta({
      description: 'Filter parameters to fetch time series.',
    }).exactOptional(),
    timeSeriesFilterRatio: TimeSeriesFilterRatioSchema.meta({
      description: 'Parameters to fetch a ratio between two time series filters.',
    }).exactOptional(),
    timeSeriesQueryLanguage: z
      .string()
      .meta({ description: 'A query used to fetch time series with MQL.' })
      .exactOptional(),
    unitOverride: z
      .string()
      .meta({
        description:
          'The unit of data contained in fetched time series. If non-empty, this unit will override any unit that accompanies fetched data. The format is the same as the unit (https://cloud.google.com/monitoring/api/ref_v3/rest/v3/projects.metricDescriptors) field in MetricDescriptor.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'TimeSeriesQuery collects the set of supported methods for querying time series data from the Stackdriver metrics API.',
  })

export type TimeSeriesQuery = z.infer<typeof TimeSeriesQuerySchema>

export const PieChartDataSetSchema = z
  .object({
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'A dimension is a structured label, class, or category for a set of measurements in your data.',
      })
      .exactOptional(),
    measures: z
      .array(MeasureSchema)
      .meta({
        description:
          'A measure is a measured value of a property in your data. For example, rainfall in inches, number of units sold, revenue gained, etc.',
      })
      .exactOptional(),
    minAlignmentPeriod: z
      .string()
      .meta({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      })
      .exactOptional(),
    sliceNameTemplate: z
      .string()
      .meta({
        description:
          "Optional. A template for the name of the slice. This name will be displayed in the legend and the tooltip of the pie chart. It replaces the auto-generated names for the slices. For example, if the template is set to ${resource.labels.zone}, the zone's value will be used for the name instead of the default name.",
      })
      .exactOptional(),
    timeSeriesQuery: TimeSeriesQuerySchema.meta({
      description:
        'Required. The query for the PieChart. See, google.monitoring.dashboard.v1.TimeSeriesQuery.',
    }).exactOptional(),
  })
  .meta({ description: 'Groups a time series query definition.' })

export type PieChartDataSet = z.infer<typeof PieChartDataSetSchema>

export const PieChartSchema = z
  .object({
    chartType: z
      .enum(['PIE_CHART_TYPE_UNSPECIFIED', 'PIE', 'DONUT'])
      .meta({ description: 'Required. Indicates the visualization type for the PieChart.' })
      .exactOptional(),
    dataSets: z
      .array(PieChartDataSetSchema)
      .meta({ description: "Required. The queries for the chart's data." })
      .exactOptional(),
    showLabels: z
      .boolean()
      .meta({
        description: "Optional. Indicates whether or not the pie chart should show slices' labels",
      })
      .exactOptional(),
  })
  .meta({ description: 'A widget that displays timeseries data as a pie or a donut.' })

export type PieChart = z.infer<typeof PieChartSchema>

export const GaugeViewSchema = z
  .object({
    lowerBound: z
      .number()
      .meta({
        description:
          'The lower bound for this gauge chart. The value of the chart should always be greater than or equal to this.',
      })
      .exactOptional(),
    upperBound: z
      .number()
      .meta({
        description:
          'The upper bound for this gauge chart. The value of the chart should always be less than or equal to this.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A gauge chart shows where the current value sits within a pre-defined range. The upper and lower bounds should define the possible range of values for the scorecard's query (inclusive).",
  })

export type GaugeView = z.infer<typeof GaugeViewSchema>

export const SparkChartViewSchema = z
  .object({
    minAlignmentPeriod: z
      .string()
      .meta({
        description:
          'The lower bound on data point frequency in the chart implemented by specifying the minimum alignment period to use in a time series query. For example, if the data is published once every 10 minutes it would not make sense to fetch and align data at one minute intervals. This field is optional and exists only as a hint.',
      })
      .exactOptional(),
    sparkChartType: z
      .enum(['SPARK_CHART_TYPE_UNSPECIFIED', 'SPARK_LINE', 'SPARK_BAR'])
      .meta({ description: 'Required. The type of sparkchart to show in this chartView.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A sparkChart is a small chart suitable for inclusion in a table-cell or inline in text. This message contains the configuration for a sparkChart to show up on a Scorecard, showing recent trends of the scorecard's timeseries.",
  })

export type SparkChartView = z.infer<typeof SparkChartViewSchema>

export const ThresholdSchema = z
  .object({
    color: z
      .enum(['COLOR_UNSPECIFIED', 'YELLOW', 'RED'])
      .meta({
        description: 'The state color for this threshold. Color is not allowed in a XyChart.',
      })
      .exactOptional(),
    direction: z
      .enum(['DIRECTION_UNSPECIFIED', 'ABOVE', 'BELOW'])
      .meta({
        description:
          'The direction for the current threshold. Direction is not allowed in a XyChart.',
      })
      .exactOptional(),
    label: z.string().meta({ description: 'A label for the threshold.' }).exactOptional(),
    targetAxis: z
      .enum(['TARGET_AXIS_UNSPECIFIED', 'Y1', 'Y2'])
      .meta({
        description:
          'The target axis to use for plotting the threshold. Target axis is not allowed in a Scorecard.',
      })
      .exactOptional(),
    value: z
      .number()
      .meta({
        description:
          'The value of the threshold. The value should be defined in the native scale of the metric.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a threshold for categorizing time series values.' })

export type Threshold = z.infer<typeof ThresholdSchema>

export const ScorecardSchema = z
  .object({
    blankView: EmptySchema.meta({
      description:
        'Will cause the Scorecard to show only the value, with no indicator to its value relative to its thresholds.',
    }).exactOptional(),
    gaugeView: GaugeViewSchema.meta({
      description: 'Will cause the scorecard to show a gauge chart.',
    }).exactOptional(),
    sparkChartView: SparkChartViewSchema.meta({
      description: 'Will cause the scorecard to show a spark chart.',
    }).exactOptional(),
    thresholds: z
      .array(ThresholdSchema)
      .meta({
        description:
          "The thresholds used to determine the state of the scorecard given the time series' current value. For an actual value x, the scorecard is in a danger state if x is less than or equal to a danger threshold that triggers below, or greater than or equal to a danger threshold that triggers above. Similarly, if x is above/below a warning threshold that triggers above/below, then the scorecard is in a warning state - unless x also puts it in a danger state. (Danger trumps warning.)As an example, consider a scorecard with the following four thresholds: { value: 90, category: 'DANGER', trigger: 'ABOVE', }, { value: 70, category: 'WARNING', trigger: 'ABOVE', }, { value: 10, category: 'DANGER', trigger: 'BELOW', }, { value: 20, category: 'WARNING', trigger: 'BELOW', } Then: values less than or equal to 10 would put the scorecard in a DANGER state, values greater than 10 but less than or equal to 20 a WARNING state, values strictly between 20 and 70 an OK state, values greater than or equal to 70 but less than 90 a WARNING state, and values greater than or equal to 90 a DANGER state.",
      })
      .exactOptional(),
    timeSeriesQuery: TimeSeriesQuerySchema.meta({
      description:
        'Required. Fields for querying time series data from the Stackdriver metrics API.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A widget showing the latest value of a metric, and how this value relates to one or more thresholds.',
  })

export type Scorecard = z.infer<typeof ScorecardSchema>

export const SectionHeaderSchema = z
  .object({
    dividerBelow: z
      .boolean()
      .meta({
        description: 'Whether to insert a divider below the section in the table of contents',
      })
      .exactOptional(),
    subtitle: z.string().meta({ description: 'The subtitle of the section' }).exactOptional(),
  })
  .meta({
    description:
      'A widget that defines a new section header. Sections populate a table of contents and allow easier navigation of long-form content.',
  })

export type SectionHeader = z.infer<typeof SectionHeaderSchema>

export const SingleViewGroupSchema = z
  .object({})
  .meta({
    description:
      'A widget that groups the other widgets by using a dropdown menu. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
  })

export type SingleViewGroup = z.infer<typeof SingleViewGroupSchema>

export const TextStyleSchema = z
  .object({
    backgroundColor: z
      .string()
      .meta({ description: 'The background color as a hex string. "#RRGGBB" or "#RGB"' })
      .exactOptional(),
    fontSize: z
      .enum([
        'FONT_SIZE_UNSPECIFIED',
        'FS_EXTRA_SMALL',
        'FS_SMALL',
        'FS_MEDIUM',
        'FS_LARGE',
        'FS_EXTRA_LARGE',
      ])
      .meta({
        description:
          'Font sizes for both the title and content. The title will still be larger relative to the content.',
      })
      .exactOptional(),
    horizontalAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'H_LEFT', 'H_CENTER', 'H_RIGHT'])
      .meta({ description: 'The horizontal alignment of both the title and content' })
      .exactOptional(),
    padding: z
      .enum([
        'PADDING_SIZE_UNSPECIFIED',
        'P_EXTRA_SMALL',
        'P_SMALL',
        'P_MEDIUM',
        'P_LARGE',
        'P_EXTRA_LARGE',
      ])
      .meta({ description: 'The amount of padding around the widget' })
      .exactOptional(),
    pointerLocation: z
      .enum([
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
      ])
      .meta({
        description: 'The pointer location for this widget (also sometimes called a "tail")',
      })
      .exactOptional(),
    textColor: z
      .string()
      .meta({ description: 'The text color as a hex string. "#RRGGBB" or "#RGB"' })
      .exactOptional(),
    verticalAlignment: z
      .enum(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'V_TOP', 'V_CENTER', 'V_BOTTOM'])
      .meta({ description: 'The vertical alignment of both the title and content' })
      .exactOptional(),
  })
  .meta({ description: 'Properties that determine how the title and content are styled' })

export type TextStyle = z.infer<typeof TextStyleSchema>

export const TextSchema = z
  .object({
    content: z.string().meta({ description: 'The text content to be displayed.' }).exactOptional(),
    format: z
      .enum(['FORMAT_UNSPECIFIED', 'MARKDOWN', 'RAW'])
      .meta({ description: 'How the text content is formatted.' })
      .exactOptional(),
    style: TextStyleSchema.meta({ description: 'How the text is styled' }).exactOptional(),
  })
  .meta({ description: 'A widget that displays textual content.' })

export type Text = z.infer<typeof TextSchema>

export const ColumnSettingsSchema = z
  .object({
    column: z.string().meta({ description: 'Required. The id of the column.' }).exactOptional(),
    visible: z
      .boolean()
      .meta({ description: 'Required. Whether the column should be visible on page load.' })
      .exactOptional(),
  })
  .meta({ description: "The persistent settings for a table's columns." })

export type ColumnSettings = z.infer<typeof ColumnSettingsSchema>

export const TableDisplayOptionsSchema = z
  .object({
    shownColumns: z
      .array(z.string())
      .meta({
        description:
          'Optional. This field is unused and has been replaced by TimeSeriesTable.column_settings',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Table display options that can be reused.' })

export type TableDisplayOptions = z.infer<typeof TableDisplayOptionsSchema>

export const TableDataSetSchema = z
  .object({
    minAlignmentPeriod: z
      .string()
      .meta({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      })
      .exactOptional(),
    tableDisplayOptions: TableDisplayOptionsSchema.meta({
      description: 'Optional. Table display options for configuring how the table is rendered.',
    }).exactOptional(),
    tableTemplate: z
      .string()
      .meta({
        description:
          'Optional. A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label\'s value i.e. "${resource.labels.project_id}."',
      })
      .exactOptional(),
    timeSeriesQuery: TimeSeriesQuerySchema.meta({
      description:
        'Required. Fields for querying time series data from the Stackdriver metrics API.',
    }).exactOptional(),
  })
  .meta({ description: 'Groups a time series query definition with table options.' })

export type TableDataSet = z.infer<typeof TableDataSetSchema>

export const TimeSeriesTableSchema = z
  .object({
    columnSettings: z
      .array(ColumnSettingsSchema)
      .meta({ description: 'Optional. The list of the persistent column settings for the table.' })
      .exactOptional(),
    dataSets: z
      .array(TableDataSetSchema)
      .meta({ description: 'Required. The data displayed in this table.' })
      .exactOptional(),
    metricVisualization: z
      .enum(['METRIC_VISUALIZATION_UNSPECIFIED', 'NUMBER', 'BAR'])
      .meta({ description: 'Optional. Store rendering strategy' })
      .exactOptional(),
  })
  .meta({ description: 'A table that displays time series data.' })

export type TimeSeriesTable = z.infer<typeof TimeSeriesTableSchema>

export const DataSetSchema = z
  .object({
    breakdowns: z
      .array(BreakdownSchema)
      .meta({ description: 'Optional. The collection of breakdowns to be applied to the dataset.' })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({ description: 'Optional. A collection of dimension columns.' })
      .exactOptional(),
    legendTemplate: z
      .string()
      .meta({
        description:
          "A template string for naming TimeSeries in the resulting data set. This should be a string with interpolations of the form ${label_name}, which will resolve to the label's value.",
      })
      .exactOptional(),
    measures: z
      .array(MeasureSchema)
      .meta({ description: 'Optional. A collection of measures.' })
      .exactOptional(),
    minAlignmentPeriod: z
      .string()
      .meta({
        description:
          'Optional. The lower bound on data point frequency for this data set, implemented by specifying the minimum alignment period to use in a time series query For example, if the data is published once every 10 minutes, the min_alignment_period should be at least 10 minutes. It would not make sense to fetch and align data at one minute intervals.',
      })
      .exactOptional(),
    plotType: z
      .enum(['PLOT_TYPE_UNSPECIFIED', 'LINE', 'STACKED_AREA', 'STACKED_BAR', 'HEATMAP'])
      .meta({ description: 'How this data should be plotted on the chart.' })
      .exactOptional(),
    targetAxis: z
      .enum(['TARGET_AXIS_UNSPECIFIED', 'Y1', 'Y2'])
      .meta({ description: 'Optional. The target axis to use for plotting the metric.' })
      .exactOptional(),
    timeSeriesQuery: TimeSeriesQuerySchema.meta({
      description:
        'Required. Fields for querying time series data from the Stackdriver metrics API.',
    }).exactOptional(),
  })
  .meta({ description: 'Groups a time series query definition with charting options.' })

export type DataSet = z.infer<typeof DataSetSchema>

export const XyChartSchema = z
  .object({
    chartOptions: ChartOptionsSchema.meta({
      description: 'Display options for the chart.',
    }).exactOptional(),
    dataSets: z
      .array(DataSetSchema)
      .meta({ description: 'Required. The data displayed in this chart.' })
      .exactOptional(),
    thresholds: z
      .array(ThresholdSchema)
      .meta({ description: 'Threshold lines drawn horizontally across the chart.' })
      .exactOptional(),
    timeshiftDuration: z
      .string()
      .meta({
        description:
          'The duration used to display a comparison chart. A comparison chart simultaneously shows values from two similar-length time periods (e.g., week-over-week metrics). The duration must be positive, and it can only be applied to charts with data sets of LINE plot type.',
      })
      .exactOptional(),
    xAxis: AxisSchema.meta({
      description: 'The properties applied to the x-axis.',
    }).exactOptional(),
    y2Axis: AxisSchema.meta({
      description: 'The properties applied to the y2-axis.',
    }).exactOptional(),
    yAxis: AxisSchema.meta({
      description: 'The properties applied to the y-axis.',
    }).exactOptional(),
  })
  .meta({ description: 'A chart that displays data on a 2D (X and Y axes) plane.' })

export type XyChart = z.infer<typeof XyChartSchema>

export const WidgetSchema = z
  .object({
    alertChart: AlertChartSchema.meta({
      description: 'A chart of alert policy data.',
    }).exactOptional(),
    blank: EmptySchema.meta({ description: 'A blank space.' }).exactOptional(),
    collapsibleGroup: CollapsibleGroupSchema.meta({
      description:
        'A widget that groups the other widgets. All widgets that are within the area spanned by the grouping widget are considered member widgets.',
    }).exactOptional(),
    errorReportingPanel: ErrorReportingPanelSchema.meta({
      description: 'A widget that displays a list of error groups.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Optional. The widget id. Ids may be made up of alphanumerics, dashes and underscores. Widget ids are optional.',
      })
      .exactOptional(),
    incidentList: IncidentListSchema.meta({
      description: 'A widget that shows list of incidents.',
    }).exactOptional(),
    logsPanel: LogsPanelSchema.meta({
      description: 'A widget that shows a stream of logs.',
    }).exactOptional(),
    pieChart: PieChartSchema.meta({
      description: 'A widget that displays timeseries data as a pie chart.',
    }).exactOptional(),
    scorecard: ScorecardSchema.meta({
      description: 'A scorecard summarizing time series data.',
    }).exactOptional(),
    sectionHeader: SectionHeaderSchema.meta({
      description: 'A widget that defines a section header for easier navigation of the dashboard.',
    }).exactOptional(),
    singleViewGroup: SingleViewGroupSchema.meta({
      description: 'A widget that groups the other widgets by using a dropdown menu.',
    }).exactOptional(),
    text: TextSchema.meta({
      description: 'A raw string or markdown displaying textual content.',
    }).exactOptional(),
    timeSeriesTable: TimeSeriesTableSchema.meta({
      description: 'A widget that displays time series data in a tabular format.',
    }).exactOptional(),
    title: z.string().meta({ description: 'Optional. The title of the widget.' }).exactOptional(),
    xyChart: XyChartSchema.meta({ description: 'A chart of time series data.' }).exactOptional(),
  })
  .meta({
    description:
      'Widget contains a single dashboard component and configuration of how to present the component in the dashboard.',
  })

export type Widget = z.infer<typeof WidgetSchema>

export const ColumnSchema = z
  .object({
    weight: z
      .string()
      .meta({
        description:
          'The relative weight of this column. The column weight is used to adjust the width of columns on the screen (relative to peers). Greater the weight, greater the width of the column on the screen. If omitted, a value of 1 is used while rendering.',
      })
      .exactOptional(),
    widgets: z
      .array(WidgetSchema)
      .meta({ description: 'The display widgets arranged vertically in this column.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the layout properties and content for a column.' })

export type Column = z.infer<typeof ColumnSchema>

export const ColumnLayoutSchema = z
  .object({
    columns: z
      .array(ColumnSchema)
      .meta({ description: 'The columns of content to display.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A simplified layout that divides the available space into vertical columns and arranges a set of widgets vertically in each column.',
  })

export type ColumnLayout = z.infer<typeof ColumnLayoutSchema>

export const DashboardFilterSchema = z
  .object({
    filterType: z
      .enum([
        'FILTER_TYPE_UNSPECIFIED',
        'RESOURCE_LABEL',
        'METRIC_LABEL',
        'USER_METADATA_LABEL',
        'SYSTEM_METADATA_LABEL',
        'GROUP',
      ])
      .meta({ description: 'The specified filter type' })
      .exactOptional(),
    labelKey: z.string().meta({ description: 'Required. The key for the label' }).exactOptional(),
    stringValue: z
      .string()
      .meta({ description: 'A variable-length string value.' })
      .exactOptional(),
    templateVariable: z
      .string()
      .meta({
        description:
          'The placeholder text that can be referenced in a filter string or MQL query. If omitted, the dashboard filter will be applied to all relevant widgets in the dashboard.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A filter to reduce the amount of data charted in relevant widgets.' })

export type DashboardFilter = z.infer<typeof DashboardFilterSchema>

export const GridLayoutSchema = z
  .object({
    columns: z
      .string()
      .meta({
        description:
          "The number of columns into which the view's width is divided. If omitted or set to zero, a system default will be used while rendering.",
      })
      .exactOptional(),
    widgets: z
      .array(WidgetSchema)
      .meta({
        description: 'The informational elements that are arranged into the columns row-first.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A basic layout divides the available space into vertical columns of equal width and arranges a list of widgets using a row-first strategy.',
  })

export type GridLayout = z.infer<typeof GridLayoutSchema>

export const TileSchema = z
  .object({
    height: z
      .int32()
      .meta({
        description:
          'The height of the tile, measured in grid blocks. Tiles must have a minimum height of 1.',
      })
      .exactOptional(),
    widget: WidgetSchema.meta({
      description: 'The informational widget contained in the tile. For example an XyChart.',
    }).exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'The width of the tile, measured in grid blocks. Tiles must have a minimum width of 1.',
      })
      .exactOptional(),
    xPos: z
      .int32()
      .meta({
        description:
          'The zero-indexed position of the tile in grid blocks relative to the left edge of the grid. Tiles must be contained within the specified number of columns. x_pos cannot be negative.',
      })
      .exactOptional(),
    yPos: z
      .int32()
      .meta({
        description:
          'The zero-indexed position of the tile in grid blocks relative to the top edge of the grid. y_pos cannot be negative.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single tile in the mosaic. The placement and size of the tile are configurable.',
  })

export type Tile = z.infer<typeof TileSchema>

export const MosaicLayoutSchema = z
  .object({
    columns: z
      .int32()
      .meta({
        description:
          'The number of columns in the mosaic grid. The number of columns must be between 1 and 12, inclusive.',
      })
      .exactOptional(),
    tiles: z.array(TileSchema).meta({ description: 'The tiles to display.' }).exactOptional(),
  })
  .meta({
    description:
      'A mosaic layout divides the available space into a grid of blocks, and overlays the grid with tiles. Unlike GridLayout, tiles may span multiple grid blocks and can be placed at arbitrary locations in the grid.',
  })

export type MosaicLayout = z.infer<typeof MosaicLayoutSchema>

export const RowSchema = z
  .object({
    weight: z
      .string()
      .meta({
        description:
          'The relative weight of this row. The row weight is used to adjust the height of rows on the screen (relative to peers). Greater the weight, greater the height of the row on the screen. If omitted, a value of 1 is used while rendering.',
      })
      .exactOptional(),
    widgets: z
      .array(WidgetSchema)
      .meta({ description: 'The display widgets arranged horizontally in this row.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the layout properties and content for a row.' })

export type Row = z.infer<typeof RowSchema>

export const RowLayoutSchema = z
  .object({
    rows: z
      .array(RowSchema)
      .meta({ description: 'The rows of content to display.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A simplified layout that divides the available space into rows and arranges a set of widgets horizontally in each row.',
  })

export type RowLayout = z.infer<typeof RowLayoutSchema>

export const DashboardSchema = z
  .object({
    columnLayout: ColumnLayoutSchema.meta({
      description:
        'The content is divided into equally spaced columns and the widgets are arranged vertically.',
    }).exactOptional(),
    dashboardFilters: z
      .array(DashboardFilterSchema)
      .meta({
        description: 'Filters to reduce the amount of data charted based on the filter criteria.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The mutable, human-readable name.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
      })
      .exactOptional(),
    gridLayout: GridLayoutSchema.meta({
      description:
        'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels applied to the dashboard' })
      .exactOptional(),
    mosaicLayout: MosaicLayoutSchema.meta({
      description:
        'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Identifier. The resource name of the dashboard.' })
      .exactOptional(),
    rowLayout: RowLayoutSchema.meta({
      description:
        'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A Google Stackdriver dashboard. Dashboards define the content and layout of pages in the Stackdriver web application.',
  })

export type Dashboard = z.infer<typeof DashboardSchema>

export const DroppedLabelsSchema = z
  .object({
    label: z
      .record(z.string(), z.string())
      .meta({
        description: 'Map from label to its value, for all labels dropped in any aggregation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of (label, value) pairs that were removed from a Distribution time series during aggregation and then added as an attachment to a Distribution.Exemplar.The full label set for the exemplars is constructed by using the dropped pairs in combination with the label values that remain on the aggregated Distribution time series. The constructed full label set can be used to identify the specific entity, such as the instance or job, which might be contributing to a long-tail. However, with dropped labels, the storage requirements are reduced because only the aggregated distribution values for a large group of time series are stored.Note that there are no guarantees on ordering of the labels from exemplar-to-exemplar and from distribution-to-distribution in the same stream, and there may be duplicates. It is up to clients to resolve any ambiguities.',
  })

export type DroppedLabels = z.infer<typeof DroppedLabelsSchema>

export const OptionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The option\'s name. For protobuf built-in options (options defined in descriptor.proto), this is the short name. For example, "map_entry". For custom options, it should be the fully-qualified name. For example, "google.api.http".',
      })
      .exactOptional(),
    value: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          "The option's value packed in an Any message. If the value is a primitive, the corresponding wrapper type defined in google/protobuf/wrappers.proto should be used. If the value is an enum, it should be stored as an int32 value using the google.protobuf.Int32Value type.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A protocol buffer option, which can be attached to a message, field, enumeration, etc.',
  })

export type Option = z.infer<typeof OptionSchema>

export const FieldSchema = z
  .object({
    cardinality: z
      .enum([
        'CARDINALITY_UNKNOWN',
        'CARDINALITY_OPTIONAL',
        'CARDINALITY_REQUIRED',
        'CARDINALITY_REPEATED',
      ])
      .meta({ description: 'The field cardinality.' })
      .exactOptional(),
    defaultValue: z
      .string()
      .meta({
        description: 'The string value of the default value of this field. Proto2 syntax only.',
      })
      .exactOptional(),
    jsonName: z.string().meta({ description: 'The field JSON name.' }).exactOptional(),
    kind: z
      .enum([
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
      ])
      .meta({ description: 'The field type.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The field name.' }).exactOptional(),
    number: z.int32().meta({ description: 'The field number.' }).exactOptional(),
    oneofIndex: z
      .int32()
      .meta({
        description:
          'The index of the field type in Type.oneofs, for message or enumeration types. The first type has index 1; zero means the type is not in the list.',
      })
      .exactOptional(),
    options: z
      .array(OptionSchema)
      .meta({ description: 'The protocol buffer options.' })
      .exactOptional(),
    packed: z
      .boolean()
      .meta({ description: 'Whether to use alternative packed wire representation.' })
      .exactOptional(),
    typeUrl: z
      .string()
      .meta({
        description:
          'The field type URL, without the scheme, for message or enumeration types. Example: "type.googleapis.com/google.protobuf.Timestamp".',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single field of a message type.' })

export type Field = z.infer<typeof FieldSchema>

export const HttpBodySchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The HTTP request/response body as raw binary.' })
      .exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page.This message can be used both in streaming and non-streaming API methods in the request as well as the response.It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body.Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })

export type HttpBody = z.infer<typeof HttpBodySchema>

export const ListDashboardsResponseSchema = z
  .object({
    dashboards: z
      .array(DashboardSchema)
      .meta({ description: 'The list of requested dashboards.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more results than have been returned, then this field is set to a non-empty value. To see the additional results, use that value as page_token in the next call to this method.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The ListDashboards request.' })

export type ListDashboardsResponse = z.infer<typeof ListDashboardsResponseSchema>

export const MonitoredProjectSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when this MonitoredProject was created.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A project being monitored (https://cloud.google.com/monitoring/settings/multiple-projects#create-multi) by a Metrics Scope.',
  })

export type MonitoredProject = z.infer<typeof MonitoredProjectSchema>

export const MetricsScopeSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when this Metrics Scope was created.',
        readOnly: true,
      })
      .exactOptional(),
    monitoredProjects: z
      .array(MonitoredProjectSchema)
      .meta({
        description: 'Output only. The list of projects monitored by this Metrics Scope.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the Monitoring Metrics Scope. On input, the resource name can be specified with the scoping project ID or number. On output, the resource name is specified with the scoping project number. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when this Metrics Scope record was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Metrics Scope (https://cloud.google.com/monitoring/settings#concept-scope) in Cloud Monitoring, which specifies one or more Google projects and zero or more AWS accounts to monitor together.',
  })

export type MetricsScope = z.infer<typeof MetricsScopeSchema>

export const ListMetricsScopesByMonitoredProjectResponseSchema = z
  .object({
    metricsScopes: z
      .array(MetricsScopeSchema)
      .meta({
        description:
          'A set of all metrics scopes that the specified monitored project has been added to.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the ListMetricsScopesByMonitoredProject method.' })

export type ListMetricsScopesByMonitoredProjectResponse = z.infer<
  typeof ListMetricsScopesByMonitoredProjectResponseSchema
>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the batch request was received.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'])
      .meta({ description: 'Current state of the batch operation.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the operation result was last updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata for longrunning operation for the edit Metrics Scope endpoints.',
  })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const QueryExemplarsRequestSchema = z
  .object({
    end: z
      .string()
      .meta({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'QueryExemplarsRequest holds all parameters of the Prometheus upstream API for querying exemplars.',
  })

export type QueryExemplarsRequest = z.infer<typeof QueryExemplarsRequestSchema>

export const QueryInstantRequestSchema = z
  .object({
    query: z
      .string()
      .meta({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      })
      .exactOptional(),
    time: z
      .string()
      .meta({
        description:
          'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'QueryInstantRequest holds all parameters of the Prometheus upstream instant query API plus GCM specific parameters.',
  })

export type QueryInstantRequest = z.infer<typeof QueryInstantRequestSchema>

export const QueryLabelsRequestSchema = z
  .object({
    end: z
      .string()
      .meta({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
    match: z
      .string()
      .meta({
        description:
          'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
      })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'QueryLabelsRequest holds all parameters of the Prometheus upstream API for returning a list of label names.',
  })

export type QueryLabelsRequest = z.infer<typeof QueryLabelsRequestSchema>

export const QueryRangeRequestSchema = z
  .object({
    end: z
      .string()
      .meta({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
    step: z
      .string()
      .meta({
        description:
          'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'QueryRangeRequest holds all parameters of the Prometheus upstream range query API plus GCM specific parameters.',
  })

export type QueryRangeRequest = z.infer<typeof QueryRangeRequestSchema>

export const QuerySeriesRequestSchema = z
  .object({
    end: z
      .string()
      .meta({
        description:
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description:
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'QuerySeries holds all parameters of the Prometheus upstream API for querying series.',
  })

export type QuerySeriesRequest = z.infer<typeof QuerySeriesRequestSchema>

export const SourceContextSchema = z
  .object({
    fileName: z
      .string()
      .meta({
        description:
          'The path-qualified name of the .proto file that contained the associated protobuf element. For example: "google/protobuf/source_context.proto".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SourceContext represents information about the source of a protobuf element, like the file in which it is defined.',
  })

export type SourceContext = z.infer<typeof SourceContextSchema>

export const SpanContextSchema = z
  .object({
    spanName: z
      .string()
      .meta({
        description:
          'The resource name of the span. The format is: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] [TRACE_ID] is a unique identifier for a trace within a project; it is a 32-character hexadecimal encoding of a 16-byte array.[SPAN_ID] is a unique identifier for a span within a trace; it is a 16-character hexadecimal encoding of an 8-byte array.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The context of a span. This is attached to an Exemplar in Distribution values during aggregation.It contains the name of a span with format: projects/[PROJECT_ID_OR_NUMBER]/traces/[TRACE_ID]/spans/[SPAN_ID] ',
  })

export type SpanContext = z.infer<typeof SpanContextSchema>

export const TypeSchema = z
  .object({
    edition: z
      .string()
      .meta({
        description: 'The source edition string, only valid when syntax is SYNTAX_EDITIONS.',
      })
      .exactOptional(),
    fields: z.array(FieldSchema).meta({ description: 'The list of fields.' }).exactOptional(),
    name: z.string().meta({ description: 'The fully qualified message name.' }).exactOptional(),
    oneofs: z
      .array(z.string())
      .meta({ description: 'The list of types appearing in oneof definitions in this type.' })
      .exactOptional(),
    options: z
      .array(OptionSchema)
      .meta({ description: 'The protocol buffer options.' })
      .exactOptional(),
    sourceContext: SourceContextSchema.meta({ description: 'The source context.' }).exactOptional(),
    syntax: z
      .enum(['SYNTAX_PROTO2', 'SYNTAX_PROTO3', 'SYNTAX_EDITIONS'])
      .meta({ description: 'The source syntax.' })
      .exactOptional(),
  })
  .meta({ description: 'A protocol buffer message type.' })

export type Type = z.infer<typeof TypeSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      monitoredResourceContainer: z.string().exactOptional(),
    }),
    response: ListMetricsScopesByMonitoredProjectResponseSchema,
  })

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DashboardSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: DashboardSchema,
  response: DashboardSchema,
})

export const getV1NameLocationLocationPrometheusApiV1LabelLabelValuesHandler = defineHandler({
  param: z.object({ name: z.string(), location: z.string(), label: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    end: z.string().exactOptional(),
    match: z.string().exactOptional(),
    start: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const postV1NameLocationLocationPrometheusApiV1LabelsHandler = defineHandler({
  param: z.object({ name: z.string(), location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryLabelsRequestSchema,
  response: HttpBodySchema,
})

export const getV1NameLocationLocationPrometheusApiV1MetadataHandler = defineHandler({
  param: z.object({ name: z.string(), location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    metric: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const postV1NameLocationLocationPrometheusApiV1QueryHandler = defineHandler({
  param: z.object({ name: z.string(), location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryInstantRequestSchema,
  response: HttpBodySchema,
})

export const postV1NameLocationLocationPrometheusApiV1QueryExemplarsHandler = defineHandler({
  param: z.object({ name: z.string(), location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryExemplarsRequestSchema,
  response: HttpBodySchema,
})

export const postV1NameLocationLocationPrometheusApiV1QueryRangeHandler = defineHandler({
  param: z.object({ name: z.string(), location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryRangeRequestSchema,
  response: HttpBodySchema,
})

export const postV1NameLocationLocationPrometheusApiV1SeriesHandler = defineHandler({
  param: z.object({ name: z.string(), location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QuerySeriesRequestSchema,
  response: HttpBodySchema,
})

export const getV1ParentDashboardsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDashboardsResponseSchema,
})

export const postV1ParentDashboardsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: DashboardSchema,
  response: DashboardSchema,
})

export const postV1ParentProjectsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MonitoredProjectSchema,
  response: OperationSchema,
})
