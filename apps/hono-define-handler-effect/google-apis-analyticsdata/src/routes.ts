import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActiveMetricRestrictionSchema = Schema.Struct({
  metricName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the restricted metric.' }),
  ),
  restrictedMetricTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA']),
    ).annotate({ description: "The reason for this metric's restriction." }),
  ),
}).annotate({ description: 'A metric actively restricted in creating the report.' })

export type ActiveMetricRestriction = Schema.Schema.Type<typeof ActiveMetricRestrictionSchema>

export const V1betaAudienceDimensionSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The API name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-api-schema#dimensions) for the list of dimension names.',
    }),
  ),
}).annotate({
  description:
    'An audience dimension is a user attribute. Specific user attributed are requested and then later returned in the `QueryAudienceExportResponse`.',
})

export type V1betaAudienceDimension = Schema.Schema.Type<typeof V1betaAudienceDimensionSchema>

export const AudienceExportSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The audience resource name. This resource name identifies the audience being listed and is shared between the Analytics Data & Admin APIs. Format: `properties/{property}/audiences/{audience}`',
    }),
  ),
  audienceDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The descriptive display name for this audience. For example, "Purchasers".',
      readOnly: true,
    }),
  ),
  beginCreatingTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when CreateAudienceExport was called and the AudienceExport began the `CREATING` state.',
      readOnly: true,
    }),
  ),
  creationQuotaTokensCharged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The total quota tokens charged during creation of the AudienceExport. Because this token count is based on activity from the `CREATING` state, this tokens charged will be fixed once an AudienceExport enters the `ACTIVE` or `FAILED` states.',
      readOnly: true,
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(V1betaAudienceDimensionSchema).annotate({
      description: 'Required. The dimensions requested and displayed in the query response.',
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Error message is populated when an audience export fails during creation. A common reason for such a failure is quota exhaustion.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Identifier. The audience export resource name assigned during creation. This resource name identifies this `AudienceExport`. Format: `properties/{property}/audienceExports/{audience_export}`',
      readOnly: true,
    }),
  ),
  percentageCompleted: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. The percentage completed for this audience export ranging between 0 to 100.',
      readOnly: true,
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The total number of rows in the AudienceExport result.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'FAILED']).annotate({
      description: 'Output only. The current state for this AudienceExport.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "An audience export is a list of users in an audience at the time of the list's creation. One audience may have multiple audience exports created for different days.",
})

export type AudienceExport = Schema.Schema.Type<typeof AudienceExportSchema>

export const AudienceListMetadataSchema = Schema.Struct({}).annotate({
  description: 'This metadata is currently blank.',
})

export type AudienceListMetadata = Schema.Schema.Type<typeof AudienceListMetadataSchema>

export const CohortReportSettingsSchema = Schema.Struct({
  accumulate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, accumulates the result from first touch day to the end day. Not supported in `RunReportRequest`.',
    }),
  ),
}).annotate({ description: 'Optional settings of a cohort report.' })

export type CohortReportSettings = Schema.Schema.Type<typeof CohortReportSettingsSchema>

export const DateRangeSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `start_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Assigns a name to this date range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `end_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
    }),
  ),
}).annotate({
  description:
    'A contiguous set of days: `startDate`, `startDate + 1`, ..., `endDate`. Requests are allowed up to 4 date ranges.',
})

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const CohortSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        "The cohort selects users whose first touch date is between start date and end date defined in the `dateRange`. This `dateRange` does not specify the full date range of event data that is present in a cohort report. In a cohort report, this `dateRange` is extended by the granularity and offset present in the `cohortsRange`; event data for the extended reporting date range is present in a cohort report. In a cohort request, this `dateRange` is required and the `dateRanges` in the `RunReportRequest` or `RunPivotReportRequest` must be unspecified. This `dateRange` should generally be aligned with the cohort's granularity. If `CohortsRange` uses daily granularity, this `dateRange` can be a single day. If `CohortsRange` uses weekly granularity, this `dateRange` can be aligned to a week boundary, starting at Sunday and ending Saturday. If `CohortsRange` uses monthly granularity, this `dateRange` can be aligned to a month, starting at the first and ending on the last day of the month.",
    }),
  ),
  dimension: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Dimension used by the cohort. Required and only supports `firstSessionDate`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Assigns a name to this cohort. The dimension `cohort` is valued to this name in a report response. If set, cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named by their zero based index `cohort_0`, `cohort_1`, etc.',
    }),
  ),
}).annotate({
  description:
    'Defines a cohort selection criteria. A cohort is a group of users who share a common characteristic. For example, users with the same `firstSessionDate` belong to the same cohort.',
})

export type Cohort = Schema.Schema.Type<typeof CohortSchema>

export const CohortsRangeSchema = Schema.Struct({
  endOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. `endOffset` specifies the end date of the extended reporting date range for a cohort report. `endOffset` can be any positive integer but is commonly set to 5 to 10 so that reports contain data on the cohort for the next several granularity time periods. If `granularity` is `DAILY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset` days. If `granularity` is `WEEKLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 7` days. If `granularity` is `MONTHLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 30` days.',
    }),
  ),
  granularity: Schema.optionalKey(
    Schema.Literals(['GRANULARITY_UNSPECIFIED', 'DAILY', 'WEEKLY', 'MONTHLY']).annotate({
      description:
        'Required. The granularity used to interpret the `startOffset` and `endOffset` for the extended reporting date range for a cohort report.',
    }),
  ),
  startOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '`startOffset` specifies the start date of the extended reporting date range for a cohort report. `startOffset` is commonly set to 0 so that reports contain data from the acquisition of the cohort forward. If `granularity` is `DAILY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset` days. If `granularity` is `WEEKLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 7` days. If `granularity` is `MONTHLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 30` days.',
    }),
  ),
}).annotate({
  description:
    'Configures the extended reporting date range for a cohort report. Specifies an offset duration to follow the cohorts over.',
})

export type CohortsRange = Schema.Schema.Type<typeof CohortsRangeSchema>

export const CohortSpecSchema = Schema.Struct({
  cohortReportSettings: Schema.optionalKey(
    CohortReportSettingsSchema.annotate({ description: 'Optional settings for a cohort report.' }),
  ),
  cohorts: Schema.optionalKey(
    Schema.Array(CohortSchema).annotate({
      description:
        'Defines the selection criteria to group users into cohorts. Most cohort reports define only a single cohort. If multiple cohorts are specified, each cohort can be recognized in the report by their name.',
    }),
  ),
  cohortsRange: Schema.optionalKey(
    CohortsRangeSchema.annotate({
      description:
        'Cohort reports follow cohorts over an extended reporting date range. This range specifies an offset duration to follow the cohorts over.',
    }),
  ),
}).annotate({
  description:
    'The specification of cohorts for a cohort report. Cohort reports create a time series of user retention for the cohort. For example, you could select the cohort of users that were acquired in the first week of September and follow that cohort for the next six weeks. Selecting the users acquired in the first week of September cohort is specified in the `cohort` object. Following that cohort for the next six weeks is specified in the `cohortsRange` object. For examples, see [Cohort Report Examples](https://developers.google.com/analytics/devguides/reporting/data/v1/advanced#cohort_report_examples). The report response could show a weekly time series where say your app has retained 60% of this cohort after three weeks and 25% of this cohort after six weeks. These two percentages can be calculated by the metric `cohortActiveUsers/cohortTotalUsers` and will be separate rows in the report.',
})

export type CohortSpec = Schema.Schema.Type<typeof CohortSpecSchema>

export const NumericValueSchema = Schema.Struct({
  doubleValue: Schema.optionalKey(Schema.Number.annotate({ description: 'Double value' })),
  int64Value: Schema.optionalKey(Schema.String.annotate({ description: 'Integer value' })),
}).annotate({ description: 'To represent a number.' })

export type NumericValue = Schema.Schema.Type<typeof NumericValueSchema>

export const BetweenFilterSchema = Schema.Struct({
  fromValue: Schema.optionalKey(
    NumericValueSchema.annotate({ description: 'Begins with this number.' }),
  ),
  toValue: Schema.optionalKey(
    NumericValueSchema.annotate({ description: 'Ends with this number.' }),
  ),
}).annotate({
  description: 'To express that the result needs to be between two numbers (inclusive).',
})

export type BetweenFilter = Schema.Schema.Type<typeof BetweenFilterSchema>

export const InListFilterSchema = Schema.Struct({
  caseSensitive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the string value is case sensitive.' }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of string values. Must be non-empty.',
    }),
  ),
}).annotate({ description: 'The result needs to be in a list of string values.' })

export type InListFilter = Schema.Schema.Type<typeof InListFilterSchema>

export const NumericFilterSchema = Schema.Struct({
  operation: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_UNSPECIFIED',
      'EQUAL',
      'LESS_THAN',
      'LESS_THAN_OR_EQUAL',
      'GREATER_THAN',
      'GREATER_THAN_OR_EQUAL',
    ]).annotate({ description: 'The operation type for this filter.' }),
  ),
  value: Schema.optionalKey(
    NumericValueSchema.annotate({ description: 'A numeric value or a date value.' }),
  ),
}).annotate({ description: 'Filters for numeric or date values.' })

export type NumericFilter = Schema.Schema.Type<typeof NumericFilterSchema>

export const StringFilterSchema = Schema.Struct({
  caseSensitive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the string value is case sensitive.' }),
  ),
  matchType: Schema.optionalKey(
    Schema.Literals([
      'MATCH_TYPE_UNSPECIFIED',
      'EXACT',
      'BEGINS_WITH',
      'ENDS_WITH',
      'CONTAINS',
      'FULL_REGEXP',
      'PARTIAL_REGEXP',
    ]).annotate({ description: 'The match type for this filter.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string value used for the matching.' }),
  ),
}).annotate({ description: 'The filter for string' })

export type StringFilter = Schema.Schema.Type<typeof StringFilterSchema>

export const FilterSchema = Schema.Struct({
  betweenFilter: Schema.optionalKey(
    BetweenFilterSchema.annotate({ description: 'A filter for two values.' }),
  ),
  fieldName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The dimension name or metric name. In most methods, dimensions & metrics can be used for the first time in this field. However in a RunPivotReportRequest, this field must be additionally specified by name in the RunPivotReportRequest's dimensions or metrics.",
    }),
  ),
  inListFilter: Schema.optionalKey(
    InListFilterSchema.annotate({ description: 'A filter for in list values.' }),
  ),
  numericFilter: Schema.optionalKey(
    NumericFilterSchema.annotate({ description: 'A filter for numeric or date values.' }),
  ),
  stringFilter: Schema.optionalKey(
    StringFilterSchema.annotate({ description: 'Strings related filter.' }),
  ),
}).annotate({ description: 'An expression to filter dimension or metric values.' })

export type Filter = Schema.Schema.Type<typeof FilterSchema>

type FilterExpressionType = {
  andGroup?: Schema.Schema.Type<typeof FilterExpressionListSchema>
  filter?: Schema.Schema.Type<typeof FilterSchema>
  notExpression?: FilterExpressionType
  orGroup?: Schema.Schema.Type<typeof FilterExpressionListSchema>
}

export const FilterExpressionSchema: Schema.Codec<FilterExpressionType, unknown> = Schema.Struct({
  andGroup: Schema.optionalKey(
    Schema.suspend(() => FilterExpressionListSchema).annotate({
      description: 'The FilterExpressions in and_group have an AND relationship.',
    }),
  ),
  filter: Schema.optionalKey(
    FilterSchema.annotate({
      description:
        "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
    }),
  ),
  notExpression: Schema.optionalKey(
    Schema.suspend(() => FilterExpressionSchema).annotate({
      description: 'The FilterExpression is NOT of not_expression.',
    }),
  ),
  orGroup: Schema.optionalKey(
    Schema.suspend(() => FilterExpressionListSchema).annotate({
      description: 'The FilterExpressions in or_group have an OR relationship.',
    }),
  ),
}).annotate({
  description:
    'To express dimension or metric filters. The fields in the same FilterExpression need to be either all dimensions or all metrics.',
})

export type FilterExpression = Schema.Schema.Type<typeof FilterExpressionSchema>

type FilterExpressionListType = {
  expressions?: readonly Schema.Schema.Type<typeof FilterExpressionSchema>[]
}

export const FilterExpressionListSchema: Schema.Codec<FilterExpressionListType, unknown> =
  Schema.Struct({
    expressions: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => FilterExpressionSchema)).annotate({
        description: 'A list of filter expressions.',
      }),
    ),
  }).annotate({ description: 'A list of filter expressions.' })

export type FilterExpressionList = Schema.Schema.Type<typeof FilterExpressionListSchema>

export const ConcatenateExpressionSchema = Schema.Struct({
  delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The delimiter placed between dimension names. Delimiters are often single characters such as "|" or "," but can be longer strings. If a dimension value contains the delimiter, both will be present in response with no distinction. For example if dimension 1 value = "US,FR", dimension 2 value = "JP", and delimiter = ",", then the response will contain "US,FR,JP".',
    }),
  ),
  dimensionNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Names of dimensions. The names must refer back to names in the dimensions field of the request.',
    }),
  ),
}).annotate({ description: 'Used to combine dimension values to a single dimension.' })

export type ConcatenateExpression = Schema.Schema.Type<typeof ConcatenateExpressionSchema>

export const CaseExpressionSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a dimension. The name must refer back to a name in dimensions field of the request.',
    }),
  ),
}).annotate({ description: 'Used to convert a dimension value to a single case.' })

export type CaseExpression = Schema.Schema.Type<typeof CaseExpressionSchema>

export const DimensionExpressionSchema = Schema.Struct({
  concatenate: Schema.optionalKey(
    ConcatenateExpressionSchema.annotate({
      description:
        'Used to combine dimension values to a single dimension. For example, dimension "country, city": concatenate(country, ", ", city).',
    }),
  ),
  lowerCase: Schema.optionalKey(
    CaseExpressionSchema.annotate({
      description: 'Used to convert a dimension value to lower case.',
    }),
  ),
  upperCase: Schema.optionalKey(
    CaseExpressionSchema.annotate({
      description: 'Used to convert a dimension value to upper case.',
    }),
  ),
}).annotate({
  description:
    'Used to express a dimension which is the result of a formula of multiple dimensions. Example usages: 1) lower_case(dimension) 2) concatenate(dimension1, symbol, dimension2).',
})

export type DimensionExpression = Schema.Schema.Type<typeof DimensionExpressionSchema>

export const DimensionSchema = Schema.Struct({
  dimensionExpression: Schema.optionalKey(
    DimensionExpressionSchema.annotate({
      description:
        'One dimension can be the result of an expression of multiple dimensions. For example, dimension "country, city": concatenate(country, ", ", city).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) for the list of dimension names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#dimensions) for the list of dimension names supported by the `runRealtimeReport` method. See [Funnel Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#dimensions) for the list of dimension names supported by the `runFunnelReport` method. If `dimensionExpression` is specified, `name` can be any string that you would like within the allowed character set. For example if a `dimensionExpression` concatenates `country` and `city`, you could call that dimension `countryAndCity`. Dimension names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Dimensions are referenced by `name` in `dimensionFilter`, `orderBys`, `dimensionExpression`, and `pivots`.',
    }),
  ),
}).annotate({
  description:
    'Dimensions are attributes of your data. For example, the dimension city indicates the city from which an event originates. Dimension values in report responses are strings; for example, the city could be "Paris" or "New York". Requests are allowed up to 9 dimensions.',
})

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const MetricSchema = Schema.Struct({
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A mathematical expression for derived metrics. For example, the metric Event count per user is `eventCount/totalUsers`.',
    }),
  ),
  invisible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if a metric is invisible in the report response. If a metric is invisible, the metric will not produce a column in the response, but can be used in `metricFilter`, `orderBys`, or a metric `expression`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the metric. See the [API Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) for the list of metric names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#metrics) for the list of metric names supported by the `runRealtimeReport` method. See [Funnel Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#metrics) for the list of metric names supported by the `runFunnelReport` method. If `expression` is specified, `name` can be any string that you would like within the allowed character set. For example if `expression` is `screenPageViews/sessions`, you could call that metric's name = `viewsPerSession`. Metric names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Metrics are referenced by `name` in `metricFilter`, `orderBys`, and metric `expression`.",
    }),
  ),
}).annotate({
  description:
    'The quantitative measurements of a report. For example, the metric `eventCount` is the total number of events. Requests are allowed up to 10 metrics.',
})

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const DimensionOrderBySchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A dimension name in the request to order by.' }),
  ),
  orderType: Schema.optionalKey(
    Schema.Literals([
      'ORDER_TYPE_UNSPECIFIED',
      'ALPHANUMERIC',
      'CASE_INSENSITIVE_ALPHANUMERIC',
      'NUMERIC',
    ]).annotate({ description: 'Controls the rule for dimension value ordering.' }),
  ),
}).annotate({ description: 'Sorts by dimension values.' })

export type DimensionOrderBy = Schema.Schema.Type<typeof DimensionOrderBySchema>

export const MetricOrderBySchema = Schema.Struct({
  metricName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A metric name in the request to order by.' }),
  ),
}).annotate({ description: 'Sorts by metric values.' })

export type MetricOrderBy = Schema.Schema.Type<typeof MetricOrderBySchema>

export const PivotSelectionSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Must be a dimension name from the request.' }),
  ),
  dimensionValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Order by only when the named dimension is this value.',
    }),
  ),
}).annotate({
  description:
    'A pair of dimension names and values. Rows with this dimension pivot pair are ordered by the metric\'s value. For example if pivots = {{"browser", "Chrome"}} and metric_name = "Sessions", then the rows will be sorted based on Sessions in Chrome. ---------|----------|----------------|----------|---------------- | Chrome | Chrome | Safari | Safari ---------|----------|----------------|----------|---------------- Country | Sessions | Pages/Sessions | Sessions | Pages/Sessions ---------|----------|----------------|----------|---------------- US | 2 | 2 | 3 | 1 ---------|----------|----------------|----------|---------------- Canada | 3 | 1 | 4 | 1 ---------|----------|----------------|----------|----------------',
})

export type PivotSelection = Schema.Schema.Type<typeof PivotSelectionSchema>

export const PivotOrderBySchema = Schema.Struct({
  metricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'In the response to order by, order rows by this column. Must be a metric name from the request.',
    }),
  ),
  pivotSelections: Schema.optionalKey(
    Schema.Array(PivotSelectionSchema).annotate({
      description:
        "Used to select a dimension name and value pivot. If multiple pivot selections are given, the sort occurs on rows where all pivot selection dimension name and value pairs match the row's dimension name and value pair.",
    }),
  ),
}).annotate({ description: 'Sorts by a pivot column group.' })

export type PivotOrderBy = Schema.Schema.Type<typeof PivotOrderBySchema>

export const OrderBySchema = Schema.Struct({
  desc: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, sorts by descending order.' }),
  ),
  dimension: Schema.optionalKey(
    DimensionOrderBySchema.annotate({ description: "Sorts results by a dimension's values." }),
  ),
  metric: Schema.optionalKey(
    MetricOrderBySchema.annotate({ description: "Sorts results by a metric's values." }),
  ),
  pivot: Schema.optionalKey(
    PivotOrderBySchema.annotate({
      description: "Sorts results by a metric's values within a pivot column group.",
    }),
  ),
}).annotate({
  description:
    'Order bys define how rows will be sorted in the response. For example, ordering rows by descending event count is one ordering, and ordering rows by the event name string is a different ordering.',
})

export type OrderBy = Schema.Schema.Type<typeof OrderBySchema>

export const PivotSchema = Schema.Struct({
  fieldNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Dimension names for visible columns in the report response. Including "dateRange" produces a date range column; for each row in the response, dimension values in the date range column will indicate the corresponding date range from the request.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of unique combinations of dimension values to return in this pivot. The `limit` parameter is required. A `limit` of 10,000 is common for single pivot requests. The product of the `limit` for each `pivot` in a `RunPivotReportRequest` must not exceed 250,000. For example, a two pivot request with `limit: 1000` in each pivot will fail because the product is `1,000,000`.',
    }),
  ),
  metricAggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']),
    ).annotate({
      description:
        'Aggregate the metrics by dimensions in this pivot using the specified metric_aggregations.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The row count of the start row. The first row is counted as row 0.',
    }),
  ),
  orderBys: Schema.optionalKey(
    Schema.Array(OrderBySchema).annotate({
      description:
        'Specifies how dimensions are ordered in the pivot. In the first Pivot, the OrderBys determine Row and PivotDimensionHeader ordering; in subsequent Pivots, the OrderBys determine only PivotDimensionHeader ordering. Dimensions specified in these OrderBys must be a subset of Pivot.field_names.',
    }),
  ),
}).annotate({
  description: 'Describes the visible dimension columns and rows in the report response.',
})

export type Pivot = Schema.Schema.Type<typeof PivotSchema>

export const RunPivotReportRequestSchema = Schema.Struct({
  cohortSpec: Schema.optionalKey(
    CohortSpecSchema.annotate({
      description:
        "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
    }),
  ),
  dateRanges: Schema.optionalKey(
    Schema.Array(DateRangeSchema).annotate({
      description:
        'The date range to retrieve event data for the report. If multiple date ranges are specified, event data from each date range is used in the report. A special dimension with field name "dateRange" can be included in a Pivot\'s field names; if included, the report compares between date ranges. In a cohort request, this `dateRanges` must be unspecified.',
    }),
  ),
  dimensionFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description:
        'The filter clause of dimensions. Dimensions must be requested to be used in this filter. Metrics cannot be used in this filter.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'The dimensions requested. All defined dimensions must be used by one of the following: dimension_expression, dimension_filter, pivots, order_bys.',
    }),
  ),
  keepEmptyRows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
    }),
  ),
  metricFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description:
        'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Metrics must be requested to be used in this filter. Dimensions cannot be used in this filter.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'The metrics requested, at least one metric needs to be specified. All defined metrics must be used by one of the following: metric_expression, metric_filter, order_bys.',
    }),
  ),
  pivots: Schema.optionalKey(
    Schema.Array(PivotSchema).annotate({
      description:
        "Describes the visual format of the report's dimensions in columns or rows. The union of the fieldNames (dimension names) in all pivots must be a subset of dimension names defined in Dimensions. No two pivots can share a dimension. A dimension is only visible if it appears in a pivot.",
    }),
  ),
  property: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
    }),
  ),
  returnPropertyQuota: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
    }),
  ),
}).annotate({ description: 'The request to generate a pivot report.' })

export type RunPivotReportRequest = Schema.Schema.Type<typeof RunPivotReportRequestSchema>

export const BatchRunPivotReportsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(RunPivotReportRequestSchema).annotate({
      description:
        'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
    }),
  ),
}).annotate({ description: 'The batch request containing multiple pivot report requests.' })

export type BatchRunPivotReportsRequest = Schema.Schema.Type<
  typeof BatchRunPivotReportsRequestSchema
>

export const DimensionValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value as a string if the dimension type is a string.' }),
  ),
}).annotate({ description: 'The value of a dimension.' })

export type DimensionValue = Schema.Schema.Type<typeof DimensionValueSchema>

export const MetricValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Measurement value. See MetricHeader for type.' }),
  ),
}).annotate({ description: 'The value of a metric.' })

export type MetricValue = Schema.Schema.Type<typeof MetricValueSchema>

export const RowSchema = Schema.Struct({
  dimensionValues: Schema.optionalKey(
    Schema.Array(DimensionValueSchema).annotate({
      description:
        'List of requested dimension values. In a PivotReport, dimension_values are only listed for dimensions included in a pivot.',
    }),
  ),
  metricValues: Schema.optionalKey(
    Schema.Array(MetricValueSchema).annotate({
      description: 'List of requested visible metric values.',
    }),
  ),
}).annotate({
  description:
    'Report data for each row. For example if RunReportRequest contains: ```none "dimensions": [ { "name": "eventName" }, { "name": "countryId" } ], "metrics": [ { "name": "eventCount" } ] ``` One row with \'in_app_purchase\' as the eventName, \'JP\' as the countryId, and 15 as the eventCount, would be: ```none "dimensionValues": [ { "value": "in_app_purchase" }, { "value": "JP" } ], "metricValues": [ { "value": "15" } ] ```',
})

export type Row = Schema.Schema.Type<typeof RowSchema>

export const DimensionHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The dimension's name." })),
}).annotate({
  description:
    'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
})

export type DimensionHeader = Schema.Schema.Type<typeof DimensionHeaderSchema>

export const SamplingMetadataSchema = Schema.Struct({
  samplesReadCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report.",
    }),
  ),
  samplingSpaceSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`.",
    }),
  ),
}).annotate({
  description:
    'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. Sampling is the practice of analyzing a subset of all data in order to uncover the meaningful information in the larger data set.',
})

export type SamplingMetadata = Schema.Schema.Type<typeof SamplingMetadataSchema>

export const SchemaRestrictionResponseSchema = Schema.Struct({
  activeMetricRestrictions: Schema.optionalKey(
    Schema.Array(ActiveMetricRestrictionSchema).annotate({
      description:
        "All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.",
    }),
  ),
}).annotate({
  description:
    'The schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
})

export type SchemaRestrictionResponse = Schema.Schema.Type<typeof SchemaRestrictionResponseSchema>

export const ResponseMetaDataSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If currency_code was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property\'s current currency_code. Currency codes are string encodings of currency types from the ISO 4217 standard (https://en.wikipedia.org/wiki/ISO_4217); for example "USD", "EUR", "JPY". To learn more, see https://support.google.com/analytics/answer/9796179.',
    }),
  ),
  dataLossFromOtherRow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report. For example, the (other) row could be dropped from the report because the request contains a filter on sessionSource = google. This parameter will still be populated if data loss from other row was present in the input aggregate data used to generate this report. To learn more, see [About the (other) row and data sampling](https://support.google.com/analytics/answer/13208658#reports).',
    }),
  ),
  emptyReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If empty reason is specified, the report is empty for this reason.',
    }),
  ),
  samplingMetadatas: Schema.optionalKey(
    Schema.Array(SamplingMetadataSchema).annotate({
      description:
        'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.',
    }),
  ),
  schemaRestrictionResponse: Schema.optionalKey(
    SchemaRestrictionResponseSchema.annotate({
      description:
        'Describes the schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
    }),
  ),
  subjectToThresholding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The property\'s current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
    }),
  ),
}).annotate({
  description: "Response's metadata carrying additional information about the report content.",
})

export type ResponseMetaData = Schema.Schema.Type<typeof ResponseMetaDataSchema>

export const MetricHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The metric's name." })),
  type: Schema.optionalKey(
    Schema.Literals([
      'METRIC_TYPE_UNSPECIFIED',
      'TYPE_INTEGER',
      'TYPE_FLOAT',
      'TYPE_SECONDS',
      'TYPE_MILLISECONDS',
      'TYPE_MINUTES',
      'TYPE_HOURS',
      'TYPE_STANDARD',
      'TYPE_CURRENCY',
      'TYPE_FEET',
      'TYPE_MILES',
      'TYPE_METERS',
      'TYPE_KILOMETERS',
    ]).annotate({ description: "The metric's data type." }),
  ),
}).annotate({
  description:
    'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
})

export type MetricHeader = Schema.Schema.Type<typeof MetricHeaderSchema>

export const PivotDimensionHeaderSchema = Schema.Struct({
  dimensionValues: Schema.optionalKey(
    Schema.Array(DimensionValueSchema).annotate({
      description: 'Values of multiple dimensions in a pivot.',
    }),
  ),
}).annotate({ description: 'Summarizes dimension values from a row for this pivot.' })

export type PivotDimensionHeader = Schema.Schema.Type<typeof PivotDimensionHeaderSchema>

export const PivotHeaderSchema = Schema.Struct({
  pivotDimensionHeaders: Schema.optionalKey(
    Schema.Array(PivotDimensionHeaderSchema).annotate({
      description:
        'The size is the same as the cardinality of the corresponding dimension combinations.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The cardinality of the pivot. The total number of rows for this pivot's fields regardless of how the parameters `offset` and `limit` are specified in the request.",
    }),
  ),
}).annotate({ description: "Dimensions' values in a single pivot." })

export type PivotHeader = Schema.Schema.Type<typeof PivotHeaderSchema>

export const QuotaStatusSchema = Schema.Struct({
  consumed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Quota consumed by this request.',
    }),
  ),
  remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Quota remaining after this request.',
    }),
  ),
}).annotate({ description: 'Current state for a particular quota group.' })

export type QuotaStatus = Schema.Schema.Type<typeof QuotaStatusSchema>

export const PropertyQuotaSchema = Schema.Struct({
  concurrentRequests: Schema.optionalKey(
    QuotaStatusSchema.annotate({
      description:
        'Standard Analytics Properties can send up to 10 concurrent requests; Analytics 360 Properties can use up to 50 concurrent requests.',
    }),
  ),
  potentiallyThresholdedRequestsPerHour: Schema.optionalKey(
    QuotaStatusSchema.annotate({
      description:
        'Analytics Properties can send up to 120 requests with potentially thresholded dimensions per hour. In a batch request, each report request is individually counted for this quota if the request contains potentially thresholded dimensions.',
    }),
  ),
  serverErrorsPerProjectPerHour: Schema.optionalKey(
    QuotaStatusSchema.annotate({
      description:
        'Standard Analytics Properties and cloud project pairs can have up to 10 server errors per hour; Analytics 360 Properties and cloud project pairs can have up to 50 server errors per hour.',
    }),
  ),
  tokensPerDay: Schema.optionalKey(
    QuotaStatusSchema.annotate({
      description:
        'Standard Analytics Properties can use up to 200,000 tokens per day; Analytics 360 Properties can use 2,000,000 tokens per day. Most requests consume fewer than 10 tokens.',
    }),
  ),
  tokensPerHour: Schema.optionalKey(
    QuotaStatusSchema.annotate({
      description:
        'Standard Analytics Properties can use up to 40,000 tokens per hour; Analytics 360 Properties can use 400,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }),
  ),
  tokensPerProjectPerHour: Schema.optionalKey(
    QuotaStatusSchema.annotate({
      description:
        'Analytics Properties can use up to 35% of their tokens per project per hour. This amounts to standard Analytics Properties can use up to 14,000 tokens per project per hour, and Analytics 360 Properties can use 140,000 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }),
  ),
}).annotate({
  description:
    'Current state of all quotas for this Analytics Property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
})

export type PropertyQuota = Schema.Schema.Type<typeof PropertyQuotaSchema>

export const RunPivotReportResponseSchema = Schema.Struct({
  aggregates: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description:
        'Aggregation of metric values. Can be totals, minimums, or maximums. The returned aggregations are controlled by the metric_aggregations in the pivot. The type of aggregation returned in each row is shown by the dimension_values which are set to "RESERVED_".',
    }),
  ),
  dimensionHeaders: Schema.optionalKey(
    Schema.Array(DimensionHeaderSchema).annotate({
      description:
        'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runPivotReport". Useful to distinguish between response types in JSON.',
    }),
  ),
  metadata: Schema.optionalKey(
    ResponseMetaDataSchema.annotate({ description: 'Metadata for the report.' }),
  ),
  metricHeaders: Schema.optionalKey(
    Schema.Array(MetricHeaderSchema).annotate({
      description:
        'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    }),
  ),
  pivotHeaders: Schema.optionalKey(
    Schema.Array(PivotHeaderSchema).annotate({
      description:
        'Summarizes the columns and rows created by a pivot. Each pivot in the request produces one header in the response. If we have a request like this: "pivots": [{ "fieldNames": ["country", "city"] }, { "fieldNames": "eventName" }] We will have the following `pivotHeaders` in the response: "pivotHeaders" : [{ "dimensionHeaders": [{ "dimensionValues": [ { "value": "United Kingdom" }, { "value": "London" } ] }, { "dimensionValues": [ { "value": "Japan" }, { "value": "Osaka" } ] }] }, { "dimensionHeaders": [{ "dimensionValues": [{ "value": "session_start" }] }, { "dimensionValues": [{ "value": "scroll" }] }] }]',
    }),
  ),
  propertyQuota: Schema.optionalKey(
    PropertyQuotaSchema.annotate({
      description: "This Analytics Property's quota state including this request.",
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'Rows of dimension value combinations and metric values in the report.',
    }),
  ),
}).annotate({ description: 'The response pivot report table corresponding to a pivot request.' })

export type RunPivotReportResponse = Schema.Schema.Type<typeof RunPivotReportResponseSchema>

export const BatchRunPivotReportsResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunPivotReports". Useful to distinguish between response types in JSON.',
    }),
  ),
  pivotReports: Schema.optionalKey(
    Schema.Array(RunPivotReportResponseSchema).annotate({
      description: 'Individual responses. Each response has a separate pivot report request.',
    }),
  ),
}).annotate({ description: 'The batch response containing multiple pivot reports.' })

export type BatchRunPivotReportsResponse = Schema.Schema.Type<
  typeof BatchRunPivotReportsResponseSchema
>

export const RunReportRequestSchema = Schema.Struct({
  cohortSpec: Schema.optionalKey(
    CohortSpecSchema.annotate({
      description:
        "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
    }),
  ),
  dateRanges: Schema.optionalKey(
    Schema.Array(DateRangeSchema).annotate({
      description:
        'Date ranges of data to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the event data for the overlapping days is included in the response rows for both date ranges. In a cohort request, this `dateRanges` must be unspecified.',
    }),
  ),
  dimensionFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description:
        'Dimension filters let you ask for only specific dimension values in the report. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description: 'The dimensions requested and displayed.',
    }),
  ),
  keepEmptyRows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
    }),
  ),
  metricAggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']),
    ).annotate({
      description:
        'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
    }),
  ),
  metricFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description:
        "The filter clause of metrics. Applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({ description: 'The metrics requested and displayed.' }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
    }),
  ),
  orderBys: Schema.optionalKey(
    Schema.Array(OrderBySchema).annotate({
      description: 'Specifies how rows are ordered in the response.',
    }),
  ),
  property: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
    }),
  ),
  returnPropertyQuota: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
    }),
  ),
}).annotate({ description: 'The request to generate a report.' })

export type RunReportRequest = Schema.Schema.Type<typeof RunReportRequestSchema>

export const BatchRunReportsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(RunReportRequestSchema).annotate({
      description:
        'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
    }),
  ),
}).annotate({ description: 'The batch request containing multiple report requests.' })

export type BatchRunReportsRequest = Schema.Schema.Type<typeof BatchRunReportsRequestSchema>

export const RunReportResponseSchema = Schema.Struct({
  dimensionHeaders: Schema.optionalKey(
    Schema.Array(DimensionHeaderSchema).annotate({
      description:
        'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runReport". Useful to distinguish between response types in JSON.',
    }),
  ),
  maximums: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'If requested, the maximum values of metrics.',
    }),
  ),
  metadata: Schema.optionalKey(
    ResponseMetaDataSchema.annotate({ description: 'Metadata for the report.' }),
  ),
  metricHeaders: Schema.optionalKey(
    Schema.Array(MetricHeaderSchema).annotate({
      description:
        'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    }),
  ),
  minimums: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'If requested, the minimum values of metrics.',
    }),
  ),
  propertyQuota: Schema.optionalKey(
    PropertyQuotaSchema.annotate({
      description: "This Analytics Property's quota state including this request.",
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'Rows of dimension value combinations and metric values in the report.',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'If requested, the totaled values of metrics.',
    }),
  ),
}).annotate({ description: 'The response report table corresponding to a request.' })

export type RunReportResponse = Schema.Schema.Type<typeof RunReportResponseSchema>

export const BatchRunReportsResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunReports". Useful to distinguish between response types in JSON.',
    }),
  ),
  reports: Schema.optionalKey(
    Schema.Array(RunReportResponseSchema).annotate({
      description: 'Individual responses. Each response has a separate report request.',
    }),
  ),
}).annotate({ description: 'The batch response containing multiple reports.' })

export type BatchRunReportsResponse = Schema.Schema.Type<typeof BatchRunReportsResponseSchema>

export const CheckCompatibilityRequestSchema = Schema.Struct({
  compatibilityFilter: Schema.optionalKey(
    Schema.Literals(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']).annotate({
      description:
        'Filters the dimensions and metrics in the response to just this compatibility. Commonly used as `”compatibilityFilter”: “COMPATIBLE”` to only return compatible dimensions & metrics.',
    }),
  ),
  dimensionFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description:
        'The filter clause of dimensions. `dimensionFilter` should be the same value as in your `runReport` request.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description:
        'The dimensions in this report. `dimensions` should be the same value as in your `runReport` request.',
    }),
  ),
  metricFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description:
        'The filter clause of metrics. `metricFilter` should be the same value as in your `runReport` request',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'The metrics in this report. `metrics` should be the same value as in your `runReport` request.',
    }),
  ),
}).annotate({
  description:
    "The request for compatibility information for a report's dimensions and metrics. Check compatibility provides a preview of the compatibility of a report; fields shared with the `runReport` request should be the same values as in your `runReport` request.",
})

export type CheckCompatibilityRequest = Schema.Schema.Type<typeof CheckCompatibilityRequestSchema>

export const DimensionMetadataSchema = Schema.Struct({
  apiName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This dimension's name. Useable in [Dimension](#Dimension)'s `name`. For example, `eventName`.",
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the category that this dimension belongs to. Similar dimensions and metrics are categorized together.',
    }),
  ),
  customDefinition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the dimension is custom to this property. This includes user, event, & item scoped custom dimensions; to learn more about custom dimensions, see https://support.google.com/analytics/answer/14240153. This also include custom channel groups; to learn more about custom channel groups, see https://support.google.com/analytics/answer/13051316.',
    }),
  ),
  deprecatedApiNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Still usable but deprecated names for this dimension. If populated, this dimension is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the dimension will be available only by `apiName`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of how this dimension is used and calculated.',
    }),
  ),
  uiName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This dimension's name within the Google Analytics user interface. For example, `Event name`.",
    }),
  ),
}).annotate({ description: 'Explains a dimension.' })

export type DimensionMetadata = Schema.Schema.Type<typeof DimensionMetadataSchema>

export const DimensionCompatibilitySchema = Schema.Struct({
  compatibility: Schema.optionalKey(
    Schema.Literals(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']).annotate({
      description:
        'The compatibility of this dimension. If the compatibility is COMPATIBLE, this dimension can be successfully added to the report.',
    }),
  ),
  dimensionMetadata: Schema.optionalKey(
    DimensionMetadataSchema.annotate({
      description:
        'The dimension metadata contains the API name for this compatibility information. The dimension metadata also contains other helpful information like the UI name and description.',
    }),
  ),
}).annotate({ description: 'The compatibility for a single dimension.' })

export type DimensionCompatibility = Schema.Schema.Type<typeof DimensionCompatibilitySchema>

export const MetricMetadataSchema = Schema.Struct({
  apiName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A metric name. Useable in [Metric](#Metric)'s `name`. For example, `eventCount`.",
    }),
  ),
  blockedReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['BLOCKED_REASON_UNSPECIFIED', 'NO_REVENUE_METRICS', 'NO_COST_METRICS']),
    ).annotate({
      description:
        'If reasons are specified, your access is blocked to this metric for this property. API requests from you to this property for this metric will succeed; however, the report will contain only zeros for this metric. API requests with metric filters on blocked metrics will fail. If reasons are empty, you have access to this metric. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the category that this metrics belongs to. Similar dimensions and metrics are categorized together.',
    }),
  ),
  customDefinition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the metric is a custom metric for this property.',
    }),
  ),
  deprecatedApiNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Still usable but deprecated names for this metric. If populated, this metric is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the metric will be available only by `apiName`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of how this metric is used and calculated.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The mathematical expression for this derived metric. Can be used in [Metric](#Metric)'s `expression` field for equivalent reports. Most metrics are not expressions, and for non-expressions, this field is empty.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'METRIC_TYPE_UNSPECIFIED',
      'TYPE_INTEGER',
      'TYPE_FLOAT',
      'TYPE_SECONDS',
      'TYPE_MILLISECONDS',
      'TYPE_MINUTES',
      'TYPE_HOURS',
      'TYPE_STANDARD',
      'TYPE_CURRENCY',
      'TYPE_FEET',
      'TYPE_MILES',
      'TYPE_METERS',
      'TYPE_KILOMETERS',
    ]).annotate({ description: 'The type of this metric.' }),
  ),
  uiName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This metric's name within the Google Analytics user interface. For example, `Event count`.",
    }),
  ),
}).annotate({ description: 'Explains a metric.' })

export type MetricMetadata = Schema.Schema.Type<typeof MetricMetadataSchema>

export const MetricCompatibilitySchema = Schema.Struct({
  compatibility: Schema.optionalKey(
    Schema.Literals(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']).annotate({
      description:
        'The compatibility of this metric. If the compatibility is COMPATIBLE, this metric can be successfully added to the report.',
    }),
  ),
  metricMetadata: Schema.optionalKey(
    MetricMetadataSchema.annotate({
      description:
        'The metric metadata contains the API name for this compatibility information. The metric metadata also contains other helpful information like the UI name and description.',
    }),
  ),
}).annotate({ description: 'The compatibility for a single metric.' })

export type MetricCompatibility = Schema.Schema.Type<typeof MetricCompatibilitySchema>

export const CheckCompatibilityResponseSchema = Schema.Struct({
  dimensionCompatibilities: Schema.optionalKey(
    Schema.Array(DimensionCompatibilitySchema).annotate({
      description: 'The compatibility of each dimension.',
    }),
  ),
  metricCompatibilities: Schema.optionalKey(
    Schema.Array(MetricCompatibilitySchema).annotate({
      description: 'The compatibility of each metric.',
    }),
  ),
}).annotate({
  description: 'The compatibility response with the compatibility of each dimension & metric.',
})

export type CheckCompatibilityResponse = Schema.Schema.Type<typeof CheckCompatibilityResponseSchema>

export const ListAudienceExportsResponseSchema = Schema.Struct({
  audienceExports: Schema.optionalKey(
    Schema.Array(AudienceExportSchema).annotate({
      description: 'Each audience export for a property.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'A list of all audience exports for a property.' })

export type ListAudienceExportsResponse = Schema.Schema.Type<
  typeof ListAudienceExportsResponseSchema
>

export const MetadataSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionMetadataSchema).annotate({ description: 'The dimension descriptions.' }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricMetadataSchema).annotate({ description: 'The metric descriptions.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of this metadata.' }),
  ),
}).annotate({
  description: 'The dimensions, metrics and comparisons currently accepted in reporting methods.',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const MinuteRangeSchema = Schema.Struct({
  endMinutesAgo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The inclusive end minute for the query as a number of minutes before now. Cannot be before `startMinutesAgo`. For example, `"endMinutesAgo": 15` specifies the report should include event data from prior to 15 minutes ago. If unspecified, `endMinutesAgo` is defaulted to 0. Standard Analytics properties can request any minute in the last 30 minutes of event data (`endMinutesAgo <= 29`), and 360 Analytics properties can request any minute in the last 60 minutes of event data (`endMinutesAgo <= 59`).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Assigns a name to this minute range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, minute ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
    }),
  ),
  startMinutesAgo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The inclusive start minute for the query as a number of minutes before now. For example, `"startMinutesAgo": 29` specifies the report should include event data from 29 minutes ago and after. Cannot be after `endMinutesAgo`. If unspecified, `startMinutesAgo` is defaulted to 29. Standard Analytics properties can request up to the last 30 minutes of event data (`startMinutesAgo <= 29`), and 360 Analytics properties can request up to the last 60 minutes of event data (`startMinutesAgo <= 59`).',
    }),
  ),
}).annotate({
  description:
    'A contiguous set of minutes: `startMinutesAgo`, `startMinutesAgo + 1`, ..., `endMinutesAgo`. Requests are allowed up to 2 minute ranges.',
})

export type MinuteRange = Schema.Schema.Type<typeof MinuteRangeSchema>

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
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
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
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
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
        'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const QueryAudienceExportRequestSchema = Schema.Struct({
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
    }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
    }),
  ),
}).annotate({ description: 'A request to list users in an audience export.' })

export type QueryAudienceExportRequest = Schema.Schema.Type<typeof QueryAudienceExportRequestSchema>

export const V1betaAudienceDimensionValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value as a string if the dimension type is a string.' }),
  ),
}).annotate({ description: 'The value of a dimension.' })

export type V1betaAudienceDimensionValue = Schema.Schema.Type<
  typeof V1betaAudienceDimensionValueSchema
>

export const V1betaAudienceRowSchema = Schema.Struct({
  dimensionValues: Schema.optionalKey(
    Schema.Array(V1betaAudienceDimensionValueSchema).annotate({
      description:
        'Each dimension value attribute for an audience user. One dimension value will be added for each dimension column requested.',
    }),
  ),
}).annotate({ description: 'Dimension value attributes for the audience user row.' })

export type V1betaAudienceRow = Schema.Schema.Type<typeof V1betaAudienceRowSchema>

export const QueryAudienceExportResponseSchema = Schema.Struct({
  audienceExport: Schema.optionalKey(
    AudienceExportSchema.annotate({
      description:
        'Configuration data about AudienceExport being queried. Returned to help interpret the audience rows in this response. For example, the dimensions in this AudienceExport correspond to the columns in the AudienceRows.',
    }),
  ),
  audienceRows: Schema.optionalKey(
    Schema.Array(V1betaAudienceRowSchema).annotate({
      description:
        "Rows for each user in an audience export. The number of rows in this response will be less than or equal to request's page size.",
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of rows in the AudienceExport result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
    }),
  ),
}).annotate({ description: 'A list of users in an audience export.' })

export type QueryAudienceExportResponse = Schema.Schema.Type<
  typeof QueryAudienceExportResponseSchema
>

export const RunRealtimeReportRequestSchema = Schema.Struct({
  dimensionFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description: 'The filter clause of dimensions. Metrics cannot be used in this filter.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description: 'The dimensions requested and displayed.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value.",
    }),
  ),
  metricAggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']),
    ).annotate({
      description:
        'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
    }),
  ),
  metricFilter: Schema.optionalKey(
    FilterExpressionSchema.annotate({
      description:
        'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Dimensions cannot be used in this filter.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({ description: 'The metrics requested and displayed.' }),
  ),
  minuteRanges: Schema.optionalKey(
    Schema.Array(MinuteRangeSchema).annotate({
      description:
        'The minute ranges of event data to read. If unspecified, one minute range for the last 30 minutes will be used. If multiple minute ranges are requested, each response row will contain a zero based minute range index. If two minute ranges overlap, the event data for the overlapping minutes is included in the response rows for both minute ranges.',
    }),
  ),
  orderBys: Schema.optionalKey(
    Schema.Array(OrderBySchema).annotate({
      description: 'Specifies how rows are ordered in the response.',
    }),
  ),
  returnPropertyQuota: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Toggles whether to return the current state of this Analytics Property's Realtime quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
    }),
  ),
}).annotate({ description: 'The request to generate a realtime report.' })

export type RunRealtimeReportRequest = Schema.Schema.Type<typeof RunRealtimeReportRequestSchema>

export const RunRealtimeReportResponseSchema = Schema.Struct({
  dimensionHeaders: Schema.optionalKey(
    Schema.Array(DimensionHeaderSchema).annotate({
      description:
        'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runRealtimeReport". Useful to distinguish between response types in JSON.',
    }),
  ),
  maximums: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'If requested, the maximum values of metrics.',
    }),
  ),
  metricHeaders: Schema.optionalKey(
    Schema.Array(MetricHeaderSchema).annotate({
      description:
        'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    }),
  ),
  minimums: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'If requested, the minimum values of metrics.',
    }),
  ),
  propertyQuota: Schema.optionalKey(
    PropertyQuotaSchema.annotate({
      description: "This Analytics Property's Realtime quota state including this request.",
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response and the `limit` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'Rows of dimension value combinations and metric values in the report.',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description: 'If requested, the totaled values of metrics.',
    }),
  ),
}).annotate({ description: 'The response realtime report table corresponding to a request.' })

export type RunRealtimeReportResponse = Schema.Schema.Type<typeof RunRealtimeReportResponseSchema>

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
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.readonly':
          'See and download your Google Analytics data',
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
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.readonly':
          'See and download your Google Analytics data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1betaNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(AudienceExportSchema),
})

export const postV1betaNameQueryHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QueryAudienceExportRequestSchema),
  response: Schema.toStandardSchemaV1(QueryAudienceExportResponseSchema),
})

export const getV1betaParentAudienceExportsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAudienceExportsResponseSchema),
})

export const postV1betaParentAudienceExportsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AudienceExportSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1betaPropertyBatchRunPivotReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ property: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BatchRunPivotReportsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchRunPivotReportsResponseSchema),
})

export const postV1betaPropertyBatchRunReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ property: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BatchRunReportsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchRunReportsResponseSchema),
})

export const postV1betaPropertyCheckCompatibilityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ property: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CheckCompatibilityRequestSchema),
  response: Schema.toStandardSchemaV1(CheckCompatibilityResponseSchema),
})

export const postV1betaPropertyRunPivotReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ property: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RunPivotReportRequestSchema),
  response: Schema.toStandardSchemaV1(RunPivotReportResponseSchema),
})

export const postV1betaPropertyRunRealtimeReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ property: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RunRealtimeReportRequestSchema),
  response: Schema.toStandardSchemaV1(RunRealtimeReportResponseSchema),
})

export const postV1betaPropertyRunReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ property: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RunReportRequestSchema),
  response: Schema.toStandardSchemaV1(RunReportResponseSchema),
})
