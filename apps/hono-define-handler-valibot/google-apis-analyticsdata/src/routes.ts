import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActiveMetricRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      metricName: v.pipe(v.string(), v.description('The name of the restricted metric.')),
      restrictedMetricTypes: v.pipe(
        v.array(v.picklist(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA'])),
        v.description("The reason for this metric's restriction."),
      ),
    }),
  ),
  v.description('A metric actively restricted in creating the report.'),
)

export type ActiveMetricRestriction = v.InferOutput<typeof ActiveMetricRestrictionSchema>

export const V1betaAudienceDimensionSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description(
          'Optional. The API name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-api-schema#dimensions) for the list of dimension names.',
        ),
      ),
    }),
  ),
  v.description(
    'An audience dimension is a user attribute. Specific user attributed are requested and then later returned in the `QueryAudienceExportResponse`.',
  ),
)

export type V1betaAudienceDimension = v.InferOutput<typeof V1betaAudienceDimensionSchema>

export const AudienceExportSchema = v.pipe(
  v.partial(
    v.object({
      audience: v.pipe(
        v.string(),
        v.description(
          'Required. The audience resource name. This resource name identifies the audience being listed and is shared between the Analytics Data & Admin APIs. Format: `properties/{property}/audiences/{audience}`',
        ),
      ),
      audienceDisplayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The descriptive display name for this audience. For example, "Purchasers".',
        ),
        v.metadata({ readOnly: true }),
      ),
      beginCreatingTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when CreateAudienceExport was called and the AudienceExport began the `CREATING` state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      creationQuotaTokensCharged: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. The total quota tokens charged during creation of the AudienceExport. Because this token count is based on activity from the `CREATING` state, this tokens charged will be fixed once an AudienceExport enters the `ACTIVE` or `FAILED` states.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dimensions: v.pipe(
        v.array(V1betaAudienceDimensionSchema),
        v.description('Required. The dimensions requested and displayed in the query response.'),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Error message is populated when an audience export fails during creation. A common reason for such a failure is quota exhaustion.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Identifier. The audience export resource name assigned during creation. This resource name identifies this `AudienceExport`. Format: `properties/{property}/audienceExports/{audience_export}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      percentageCompleted: v.pipe(
        v.number(),
        v.description(
          'Output only. The percentage completed for this audience export ranging between 0 to 100.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The total number of rows in the AudienceExport result.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'FAILED']),
        v.description('Output only. The current state for this AudienceExport.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "An audience export is a list of users in an audience at the time of the list's creation. One audience may have multiple audience exports created for different days.",
  ),
)

export type AudienceExport = v.InferOutput<typeof AudienceExportSchema>

export const AudienceListMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('This metadata is currently blank.'),
)

export type AudienceListMetadata = v.InferOutput<typeof AudienceListMetadataSchema>

export const CohortReportSettingsSchema = v.pipe(
  v.partial(
    v.object({
      accumulate: v.pipe(
        v.boolean(),
        v.description(
          'If true, accumulates the result from first touch day to the end day. Not supported in `RunReportRequest`.',
        ),
      ),
    }),
  ),
  v.description('Optional settings of a cohort report.'),
)

export type CohortReportSettings = v.InferOutput<typeof CohortReportSettingsSchema>

export const DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        v.string(),
        v.description(
          "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `start_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Assigns a name to this date range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.description(
          "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `end_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
        ),
      ),
    }),
  ),
  v.description(
    'A contiguous set of days: `startDate`, `startDate + 1`, ..., `endDate`. Requests are allowed up to 4 date ranges.',
  ),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const CohortSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        DateRangeSchema,
        v.description(
          "The cohort selects users whose first touch date is between start date and end date defined in the `dateRange`. This `dateRange` does not specify the full date range of event data that is present in a cohort report. In a cohort report, this `dateRange` is extended by the granularity and offset present in the `cohortsRange`; event data for the extended reporting date range is present in a cohort report. In a cohort request, this `dateRange` is required and the `dateRanges` in the `RunReportRequest` or `RunPivotReportRequest` must be unspecified. This `dateRange` should generally be aligned with the cohort's granularity. If `CohortsRange` uses daily granularity, this `dateRange` can be a single day. If `CohortsRange` uses weekly granularity, this `dateRange` can be aligned to a week boundary, starting at Sunday and ending Saturday. If `CohortsRange` uses monthly granularity, this `dateRange` can be aligned to a month, starting at the first and ending on the last day of the month.",
        ),
      ),
      dimension: v.pipe(
        v.string(),
        v.description(
          'Dimension used by the cohort. Required and only supports `firstSessionDate`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Assigns a name to this cohort. The dimension `cohort` is valued to this name in a report response. If set, cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named by their zero based index `cohort_0`, `cohort_1`, etc.',
        ),
      ),
    }),
  ),
  v.description(
    'Defines a cohort selection criteria. A cohort is a group of users who share a common characteristic. For example, users with the same `firstSessionDate` belong to the same cohort.',
  ),
)

export type Cohort = v.InferOutput<typeof CohortSchema>

export const CohortsRangeSchema = v.pipe(
  v.partial(
    v.object({
      endOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. `endOffset` specifies the end date of the extended reporting date range for a cohort report. `endOffset` can be any positive integer but is commonly set to 5 to 10 so that reports contain data on the cohort for the next several granularity time periods. If `granularity` is `DAILY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset` days. If `granularity` is `WEEKLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 7` days. If `granularity` is `MONTHLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 30` days.',
        ),
      ),
      granularity: v.pipe(
        v.picklist(['GRANULARITY_UNSPECIFIED', 'DAILY', 'WEEKLY', 'MONTHLY']),
        v.description(
          'Required. The granularity used to interpret the `startOffset` and `endOffset` for the extended reporting date range for a cohort report.',
        ),
      ),
      startOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '`startOffset` specifies the start date of the extended reporting date range for a cohort report. `startOffset` is commonly set to 0 so that reports contain data from the acquisition of the cohort forward. If `granularity` is `DAILY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset` days. If `granularity` is `WEEKLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 7` days. If `granularity` is `MONTHLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 30` days.',
        ),
      ),
    }),
  ),
  v.description(
    'Configures the extended reporting date range for a cohort report. Specifies an offset duration to follow the cohorts over.',
  ),
)

export type CohortsRange = v.InferOutput<typeof CohortsRangeSchema>

export const CohortSpecSchema = v.pipe(
  v.partial(
    v.object({
      cohortReportSettings: v.pipe(
        CohortReportSettingsSchema,
        v.description('Optional settings for a cohort report.'),
      ),
      cohorts: v.pipe(
        v.array(CohortSchema),
        v.description(
          'Defines the selection criteria to group users into cohorts. Most cohort reports define only a single cohort. If multiple cohorts are specified, each cohort can be recognized in the report by their name.',
        ),
      ),
      cohortsRange: v.pipe(
        CohortsRangeSchema,
        v.description(
          'Cohort reports follow cohorts over an extended reporting date range. This range specifies an offset duration to follow the cohorts over.',
        ),
      ),
    }),
  ),
  v.description(
    'The specification of cohorts for a cohort report. Cohort reports create a time series of user retention for the cohort. For example, you could select the cohort of users that were acquired in the first week of September and follow that cohort for the next six weeks. Selecting the users acquired in the first week of September cohort is specified in the `cohort` object. Following that cohort for the next six weeks is specified in the `cohortsRange` object. For examples, see [Cohort Report Examples](https://developers.google.com/analytics/devguides/reporting/data/v1/advanced#cohort_report_examples). The report response could show a weekly time series where say your app has retained 60% of this cohort after three weeks and 25% of this cohort after six weeks. These two percentages can be calculated by the metric `cohortActiveUsers/cohortTotalUsers` and will be separate rows in the report.',
  ),
)

export type CohortSpec = v.InferOutput<typeof CohortSpecSchema>

export const NumericValueSchema = v.pipe(
  v.partial(
    v.object({
      doubleValue: v.pipe(v.number(), v.description('Double value')),
      int64Value: v.pipe(v.string(), v.description('Integer value')),
    }),
  ),
  v.description('To represent a number.'),
)

export type NumericValue = v.InferOutput<typeof NumericValueSchema>

export const BetweenFilterSchema = v.pipe(
  v.partial(
    v.object({
      fromValue: v.pipe(NumericValueSchema, v.description('Begins with this number.')),
      toValue: v.pipe(NumericValueSchema, v.description('Ends with this number.')),
    }),
  ),
  v.description('To express that the result needs to be between two numbers (inclusive).'),
)

export type BetweenFilter = v.InferOutput<typeof BetweenFilterSchema>

export const InListFilterSchema = v.pipe(
  v.partial(
    v.object({
      caseSensitive: v.pipe(
        v.boolean(),
        v.description('If true, the string value is case sensitive.'),
      ),
      values: v.pipe(
        v.array(v.string()),
        v.description('The list of string values. Must be non-empty.'),
      ),
    }),
  ),
  v.description('The result needs to be in a list of string values.'),
)

export type InListFilter = v.InferOutput<typeof InListFilterSchema>

export const NumericFilterSchema = v.pipe(
  v.partial(
    v.object({
      operation: v.pipe(
        v.picklist([
          'OPERATION_UNSPECIFIED',
          'EQUAL',
          'LESS_THAN',
          'LESS_THAN_OR_EQUAL',
          'GREATER_THAN',
          'GREATER_THAN_OR_EQUAL',
        ]),
        v.description('The operation type for this filter.'),
      ),
      value: v.pipe(NumericValueSchema, v.description('A numeric value or a date value.')),
    }),
  ),
  v.description('Filters for numeric or date values.'),
)

export type NumericFilter = v.InferOutput<typeof NumericFilterSchema>

export const StringFilterSchema = v.pipe(
  v.partial(
    v.object({
      caseSensitive: v.pipe(
        v.boolean(),
        v.description('If true, the string value is case sensitive.'),
      ),
      matchType: v.pipe(
        v.picklist([
          'MATCH_TYPE_UNSPECIFIED',
          'EXACT',
          'BEGINS_WITH',
          'ENDS_WITH',
          'CONTAINS',
          'FULL_REGEXP',
          'PARTIAL_REGEXP',
        ]),
        v.description('The match type for this filter.'),
      ),
      value: v.pipe(v.string(), v.description('The string value used for the matching.')),
    }),
  ),
  v.description('The filter for string'),
)

export type StringFilter = v.InferOutput<typeof StringFilterSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      betweenFilter: v.pipe(BetweenFilterSchema, v.description('A filter for two values.')),
      fieldName: v.pipe(
        v.string(),
        v.description(
          "The dimension name or metric name. In most methods, dimensions & metrics can be used for the first time in this field. However in a RunPivotReportRequest, this field must be additionally specified by name in the RunPivotReportRequest's dimensions or metrics.",
        ),
      ),
      inListFilter: v.pipe(InListFilterSchema, v.description('A filter for in list values.')),
      numericFilter: v.pipe(
        NumericFilterSchema,
        v.description('A filter for numeric or date values.'),
      ),
      stringFilter: v.pipe(StringFilterSchema, v.description('Strings related filter.')),
    }),
  ),
  v.description('An expression to filter dimension or metric values.'),
)

export type Filter = v.InferOutput<typeof FilterSchema>

type FilterExpressionType = {
  andGroup?: v.InferOutput<typeof FilterExpressionListSchema> | undefined
  filter?: v.InferOutput<typeof FilterSchema> | undefined
  notExpression?: FilterExpressionType | undefined
  orGroup?: v.InferOutput<typeof FilterExpressionListSchema> | undefined
}

export const FilterExpressionSchema: v.GenericSchema<FilterExpressionType> = v.pipe(
  v.partial(
    v.object({
      andGroup: v.pipe(
        v.lazy(() => FilterExpressionListSchema),
        v.description('The FilterExpressions in and_group have an AND relationship.'),
      ),
      filter: v.pipe(
        FilterSchema,
        v.description(
          "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
        ),
      ),
      notExpression: v.pipe(
        v.lazy(() => FilterExpressionSchema),
        v.description('The FilterExpression is NOT of not_expression.'),
      ),
      orGroup: v.pipe(
        v.lazy(() => FilterExpressionListSchema),
        v.description('The FilterExpressions in or_group have an OR relationship.'),
      ),
    }),
  ),
  v.description(
    'To express dimension or metric filters. The fields in the same FilterExpression need to be either all dimensions or all metrics.',
  ),
)

export type FilterExpression = v.InferOutput<typeof FilterExpressionSchema>

type FilterExpressionListType = {
  expressions?: v.InferOutput<typeof FilterExpressionSchema>[] | undefined
}

export const FilterExpressionListSchema: v.GenericSchema<FilterExpressionListType> = v.pipe(
  v.partial(
    v.object({
      expressions: v.pipe(
        v.array(v.lazy(() => FilterExpressionSchema)),
        v.description('A list of filter expressions.'),
      ),
    }),
  ),
  v.description('A list of filter expressions.'),
)

export type FilterExpressionList = v.InferOutput<typeof FilterExpressionListSchema>

export const ConcatenateExpressionSchema = v.pipe(
  v.partial(
    v.object({
      delimiter: v.pipe(
        v.string(),
        v.description(
          'The delimiter placed between dimension names. Delimiters are often single characters such as "|" or "," but can be longer strings. If a dimension value contains the delimiter, both will be present in response with no distinction. For example if dimension 1 value = "US,FR", dimension 2 value = "JP", and delimiter = ",", then the response will contain "US,FR,JP".',
        ),
      ),
      dimensionNames: v.pipe(
        v.array(v.string()),
        v.description(
          'Names of dimensions. The names must refer back to names in the dimensions field of the request.',
        ),
      ),
    }),
  ),
  v.description('Used to combine dimension values to a single dimension.'),
)

export type ConcatenateExpression = v.InferOutput<typeof ConcatenateExpressionSchema>

export const CaseExpressionSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description(
          'Name of a dimension. The name must refer back to a name in dimensions field of the request.',
        ),
      ),
    }),
  ),
  v.description('Used to convert a dimension value to a single case.'),
)

export type CaseExpression = v.InferOutput<typeof CaseExpressionSchema>

export const DimensionExpressionSchema = v.pipe(
  v.partial(
    v.object({
      concatenate: v.pipe(
        ConcatenateExpressionSchema,
        v.description(
          'Used to combine dimension values to a single dimension. For example, dimension "country, city": concatenate(country, ", ", city).',
        ),
      ),
      lowerCase: v.pipe(
        CaseExpressionSchema,
        v.description('Used to convert a dimension value to lower case.'),
      ),
      upperCase: v.pipe(
        CaseExpressionSchema,
        v.description('Used to convert a dimension value to upper case.'),
      ),
    }),
  ),
  v.description(
    'Used to express a dimension which is the result of a formula of multiple dimensions. Example usages: 1) lower_case(dimension) 2) concatenate(dimension1, symbol, dimension2).',
  ),
)

export type DimensionExpression = v.InferOutput<typeof DimensionExpressionSchema>

export const DimensionSchema = v.pipe(
  v.partial(
    v.object({
      dimensionExpression: v.pipe(
        DimensionExpressionSchema,
        v.description(
          'One dimension can be the result of an expression of multiple dimensions. For example, dimension "country, city": concatenate(country, ", ", city).',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) for the list of dimension names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#dimensions) for the list of dimension names supported by the `runRealtimeReport` method. See [Funnel Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#dimensions) for the list of dimension names supported by the `runFunnelReport` method. If `dimensionExpression` is specified, `name` can be any string that you would like within the allowed character set. For example if a `dimensionExpression` concatenates `country` and `city`, you could call that dimension `countryAndCity`. Dimension names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Dimensions are referenced by `name` in `dimensionFilter`, `orderBys`, `dimensionExpression`, and `pivots`.',
        ),
      ),
    }),
  ),
  v.description(
    'Dimensions are attributes of your data. For example, the dimension city indicates the city from which an event originates. Dimension values in report responses are strings; for example, the city could be "Paris" or "New York". Requests are allowed up to 9 dimensions.',
  ),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      expression: v.pipe(
        v.string(),
        v.description(
          'A mathematical expression for derived metrics. For example, the metric Event count per user is `eventCount/totalUsers`.',
        ),
      ),
      invisible: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if a metric is invisible in the report response. If a metric is invisible, the metric will not produce a column in the response, but can be used in `metricFilter`, `orderBys`, or a metric `expression`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the metric. See the [API Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) for the list of metric names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#metrics) for the list of metric names supported by the `runRealtimeReport` method. See [Funnel Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#metrics) for the list of metric names supported by the `runFunnelReport` method. If `expression` is specified, `name` can be any string that you would like within the allowed character set. For example if `expression` is `screenPageViews/sessions`, you could call that metric's name = `viewsPerSession`. Metric names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Metrics are referenced by `name` in `metricFilter`, `orderBys`, and metric `expression`.",
        ),
      ),
    }),
  ),
  v.description(
    'The quantitative measurements of a report. For example, the metric `eventCount` is the total number of events. Requests are allowed up to 10 metrics.',
  ),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const DimensionOrderBySchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description('A dimension name in the request to order by.'),
      ),
      orderType: v.pipe(
        v.picklist([
          'ORDER_TYPE_UNSPECIFIED',
          'ALPHANUMERIC',
          'CASE_INSENSITIVE_ALPHANUMERIC',
          'NUMERIC',
        ]),
        v.description('Controls the rule for dimension value ordering.'),
      ),
    }),
  ),
  v.description('Sorts by dimension values.'),
)

export type DimensionOrderBy = v.InferOutput<typeof DimensionOrderBySchema>

export const MetricOrderBySchema = v.pipe(
  v.partial(
    v.object({
      metricName: v.pipe(v.string(), v.description('A metric name in the request to order by.')),
    }),
  ),
  v.description('Sorts by metric values.'),
)

export type MetricOrderBy = v.InferOutput<typeof MetricOrderBySchema>

export const PivotSelectionSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description('Must be a dimension name from the request.'),
      ),
      dimensionValue: v.pipe(
        v.string(),
        v.description('Order by only when the named dimension is this value.'),
      ),
    }),
  ),
  v.description(
    'A pair of dimension names and values. Rows with this dimension pivot pair are ordered by the metric\'s value. For example if pivots = {{"browser", "Chrome"}} and metric_name = "Sessions", then the rows will be sorted based on Sessions in Chrome. ---------|----------|----------------|----------|---------------- | Chrome | Chrome | Safari | Safari ---------|----------|----------------|----------|---------------- Country | Sessions | Pages/Sessions | Sessions | Pages/Sessions ---------|----------|----------------|----------|---------------- US | 2 | 2 | 3 | 1 ---------|----------|----------------|----------|---------------- Canada | 3 | 1 | 4 | 1 ---------|----------|----------------|----------|----------------',
  ),
)

export type PivotSelection = v.InferOutput<typeof PivotSelectionSchema>

export const PivotOrderBySchema = v.pipe(
  v.partial(
    v.object({
      metricName: v.pipe(
        v.string(),
        v.description(
          'In the response to order by, order rows by this column. Must be a metric name from the request.',
        ),
      ),
      pivotSelections: v.pipe(
        v.array(PivotSelectionSchema),
        v.description(
          "Used to select a dimension name and value pivot. If multiple pivot selections are given, the sort occurs on rows where all pivot selection dimension name and value pairs match the row's dimension name and value pair.",
        ),
      ),
    }),
  ),
  v.description('Sorts by a pivot column group.'),
)

export type PivotOrderBy = v.InferOutput<typeof PivotOrderBySchema>

export const OrderBySchema = v.pipe(
  v.partial(
    v.object({
      desc: v.pipe(v.boolean(), v.description('If true, sorts by descending order.')),
      dimension: v.pipe(
        DimensionOrderBySchema,
        v.description("Sorts results by a dimension's values."),
      ),
      metric: v.pipe(MetricOrderBySchema, v.description("Sorts results by a metric's values.")),
      pivot: v.pipe(
        PivotOrderBySchema,
        v.description("Sorts results by a metric's values within a pivot column group."),
      ),
    }),
  ),
  v.description(
    'Order bys define how rows will be sorted in the response. For example, ordering rows by descending event count is one ordering, and ordering rows by the event name string is a different ordering.',
  ),
)

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const PivotSchema = v.pipe(
  v.partial(
    v.object({
      fieldNames: v.pipe(
        v.array(v.string()),
        v.description(
          'Dimension names for visible columns in the report response. Including "dateRange" produces a date range column; for each row in the response, dimension values in the date range column will indicate the corresponding date range from the request.',
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          'The number of unique combinations of dimension values to return in this pivot. The `limit` parameter is required. A `limit` of 10,000 is common for single pivot requests. The product of the `limit` for each `pivot` in a `RunPivotReportRequest` must not exceed 250,000. For example, a two pivot request with `limit: 1000` in each pivot will fail because the product is `1,000,000`.',
        ),
      ),
      metricAggregations: v.pipe(
        v.array(
          v.picklist(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']),
        ),
        v.description(
          'Aggregate the metrics by dimensions in this pivot using the specified metric_aggregations.',
        ),
      ),
      offset: v.pipe(
        v.string(),
        v.description('The row count of the start row. The first row is counted as row 0.'),
      ),
      orderBys: v.pipe(
        v.array(OrderBySchema),
        v.description(
          'Specifies how dimensions are ordered in the pivot. In the first Pivot, the OrderBys determine Row and PivotDimensionHeader ordering; in subsequent Pivots, the OrderBys determine only PivotDimensionHeader ordering. Dimensions specified in these OrderBys must be a subset of Pivot.field_names.',
        ),
      ),
    }),
  ),
  v.description('Describes the visible dimension columns and rows in the report response.'),
)

export type Pivot = v.InferOutput<typeof PivotSchema>

export const RunPivotReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      cohortSpec: v.pipe(
        CohortSpecSchema,
        v.description(
          "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
        ),
      ),
      dateRanges: v.pipe(
        v.array(DateRangeSchema),
        v.description(
          'The date range to retrieve event data for the report. If multiple date ranges are specified, event data from each date range is used in the report. A special dimension with field name "dateRange" can be included in a Pivot\'s field names; if included, the report compares between date ranges. In a cohort request, this `dateRanges` must be unspecified.',
        ),
      ),
      dimensionFilter: v.pipe(
        FilterExpressionSchema,
        v.description(
          'The filter clause of dimensions. Dimensions must be requested to be used in this filter. Metrics cannot be used in this filter.',
        ),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'The dimensions requested. All defined dimensions must be used by one of the following: dimension_expression, dimension_filter, pivots, order_bys.',
        ),
      ),
      keepEmptyRows: v.pipe(
        v.boolean(),
        v.description(
          'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
        ),
      ),
      metricFilter: v.pipe(
        FilterExpressionSchema,
        v.description(
          'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Metrics must be requested to be used in this filter. Dimensions cannot be used in this filter.',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'The metrics requested, at least one metric needs to be specified. All defined metrics must be used by one of the following: metric_expression, metric_filter, order_bys.',
        ),
      ),
      pivots: v.pipe(
        v.array(PivotSchema),
        v.description(
          "Describes the visual format of the report's dimensions in columns or rows. The union of the fieldNames (dimension names) in all pivots must be a subset of dimension names defined in Dimensions. No two pivots can share a dimension. A dimension is only visible if it appears in a pivot.",
        ),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
        ),
      ),
      returnPropertyQuota: v.pipe(
        v.boolean(),
        v.description(
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
        ),
      ),
    }),
  ),
  v.description('The request to generate a pivot report.'),
)

export type RunPivotReportRequest = v.InferOutput<typeof RunPivotReportRequestSchema>

export const BatchRunPivotReportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(RunPivotReportRequestSchema),
        v.description(
          'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
        ),
      ),
    }),
  ),
  v.description('The batch request containing multiple pivot report requests.'),
)

export type BatchRunPivotReportsRequest = v.InferOutput<typeof BatchRunPivotReportsRequestSchema>

export const DimensionValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('Value as a string if the dimension type is a string.'),
      ),
    }),
  ),
  v.description('The value of a dimension.'),
)

export type DimensionValue = v.InferOutput<typeof DimensionValueSchema>

export const MetricValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('Measurement value. See MetricHeader for type.')),
    }),
  ),
  v.description('The value of a metric.'),
)

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const RowSchema = v.pipe(
  v.partial(
    v.object({
      dimensionValues: v.pipe(
        v.array(DimensionValueSchema),
        v.description(
          'List of requested dimension values. In a PivotReport, dimension_values are only listed for dimensions included in a pivot.',
        ),
      ),
      metricValues: v.pipe(
        v.array(MetricValueSchema),
        v.description('List of requested visible metric values.'),
      ),
    }),
  ),
  v.description(
    'Report data for each row. For example if RunReportRequest contains: ```none "dimensions": [ { "name": "eventName" }, { "name": "countryId" } ], "metrics": [ { "name": "eventCount" } ] ``` One row with \'in_app_purchase\' as the eventName, \'JP\' as the countryId, and 15 as the eventCount, would be: ```none "dimensionValues": [ { "value": "in_app_purchase" }, { "value": "JP" } ], "metricValues": [ { "value": "15" } ] ```',
  ),
)

export type Row = v.InferOutput<typeof RowSchema>

export const DimensionHeaderSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description("The dimension's name.")) })),
  v.description(
    'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
  ),
)

export type DimensionHeader = v.InferOutput<typeof DimensionHeaderSchema>

export const SamplingMetadataSchema = v.pipe(
  v.partial(
    v.object({
      samplesReadCount: v.pipe(
        v.string(),
        v.description(
          "The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report.",
        ),
      ),
      samplingSpaceSize: v.pipe(
        v.string(),
        v.description(
          "The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`.",
        ),
      ),
    }),
  ),
  v.description(
    'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. Sampling is the practice of analyzing a subset of all data in order to uncover the meaningful information in the larger data set.',
  ),
)

export type SamplingMetadata = v.InferOutput<typeof SamplingMetadataSchema>

export const SchemaRestrictionResponseSchema = v.pipe(
  v.partial(
    v.object({
      activeMetricRestrictions: v.pipe(
        v.array(ActiveMetricRestrictionSchema),
        v.description(
          "All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.",
        ),
      ),
    }),
  ),
  v.description(
    'The schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
  ),
)

export type SchemaRestrictionResponse = v.InferOutput<typeof SchemaRestrictionResponseSchema>

export const ResponseMetaDataSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If currency_code was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property\'s current currency_code. Currency codes are string encodings of currency types from the ISO 4217 standard (https://en.wikipedia.org/wiki/ISO_4217); for example "USD", "EUR", "JPY". To learn more, see https://support.google.com/analytics/answer/9796179.',
        ),
      ),
      dataLossFromOtherRow: v.pipe(
        v.boolean(),
        v.description(
          'If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report. For example, the (other) row could be dropped from the report because the request contains a filter on sessionSource = google. This parameter will still be populated if data loss from other row was present in the input aggregate data used to generate this report. To learn more, see [About the (other) row and data sampling](https://support.google.com/analytics/answer/13208658#reports).',
        ),
      ),
      emptyReason: v.pipe(
        v.string(),
        v.description('If empty reason is specified, the report is empty for this reason.'),
      ),
      samplingMetadatas: v.pipe(
        v.array(SamplingMetadataSchema),
        v.description(
          'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.',
        ),
      ),
      schemaRestrictionResponse: v.pipe(
        SchemaRestrictionResponseSchema,
        v.description(
          'Describes the schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
        ),
      ),
      subjectToThresholding: v.pipe(
        v.boolean(),
        v.description(
          'If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'The property\'s current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
        ),
      ),
    }),
  ),
  v.description("Response's metadata carrying additional information about the report content."),
)

export type ResponseMetaData = v.InferOutput<typeof ResponseMetaDataSchema>

export const MetricHeaderSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The metric's name.")),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description("The metric's data type."),
      ),
    }),
  ),
  v.description(
    'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
  ),
)

export type MetricHeader = v.InferOutput<typeof MetricHeaderSchema>

export const PivotDimensionHeaderSchema = v.pipe(
  v.partial(
    v.object({
      dimensionValues: v.pipe(
        v.array(DimensionValueSchema),
        v.description('Values of multiple dimensions in a pivot.'),
      ),
    }),
  ),
  v.description('Summarizes dimension values from a row for this pivot.'),
)

export type PivotDimensionHeader = v.InferOutput<typeof PivotDimensionHeaderSchema>

export const PivotHeaderSchema = v.pipe(
  v.partial(
    v.object({
      pivotDimensionHeaders: v.pipe(
        v.array(PivotDimensionHeaderSchema),
        v.description(
          'The size is the same as the cardinality of the corresponding dimension combinations.',
        ),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The cardinality of the pivot. The total number of rows for this pivot's fields regardless of how the parameters `offset` and `limit` are specified in the request.",
        ),
      ),
    }),
  ),
  v.description("Dimensions' values in a single pivot."),
)

export type PivotHeader = v.InferOutput<typeof PivotHeaderSchema>

export const QuotaStatusSchema = v.pipe(
  v.partial(
    v.object({
      consumed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Quota consumed by this request.'),
      ),
      remaining: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Quota remaining after this request.'),
      ),
    }),
  ),
  v.description('Current state for a particular quota group.'),
)

export type QuotaStatus = v.InferOutput<typeof QuotaStatusSchema>

export const PropertyQuotaSchema = v.pipe(
  v.partial(
    v.object({
      concurrentRequests: v.pipe(
        QuotaStatusSchema,
        v.description(
          'Standard Analytics Properties can send up to 10 concurrent requests; Analytics 360 Properties can use up to 50 concurrent requests.',
        ),
      ),
      potentiallyThresholdedRequestsPerHour: v.pipe(
        QuotaStatusSchema,
        v.description(
          'Analytics Properties can send up to 120 requests with potentially thresholded dimensions per hour. In a batch request, each report request is individually counted for this quota if the request contains potentially thresholded dimensions.',
        ),
      ),
      serverErrorsPerProjectPerHour: v.pipe(
        QuotaStatusSchema,
        v.description(
          'Standard Analytics Properties and cloud project pairs can have up to 10 server errors per hour; Analytics 360 Properties and cloud project pairs can have up to 50 server errors per hour.',
        ),
      ),
      tokensPerDay: v.pipe(
        QuotaStatusSchema,
        v.description(
          'Standard Analytics Properties can use up to 200,000 tokens per day; Analytics 360 Properties can use 2,000,000 tokens per day. Most requests consume fewer than 10 tokens.',
        ),
      ),
      tokensPerHour: v.pipe(
        QuotaStatusSchema,
        v.description(
          'Standard Analytics Properties can use up to 40,000 tokens per hour; Analytics 360 Properties can use 400,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
        ),
      ),
      tokensPerProjectPerHour: v.pipe(
        QuotaStatusSchema,
        v.description(
          'Analytics Properties can use up to 35% of their tokens per project per hour. This amounts to standard Analytics Properties can use up to 14,000 tokens per project per hour, and Analytics 360 Properties can use 140,000 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
        ),
      ),
    }),
  ),
  v.description(
    'Current state of all quotas for this Analytics Property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
  ),
)

export type PropertyQuota = v.InferOutput<typeof PropertyQuotaSchema>

export const RunPivotReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      aggregates: v.pipe(
        v.array(RowSchema),
        v.description(
          'Aggregation of metric values. Can be totals, minimums, or maximums. The returned aggregations are controlled by the metric_aggregations in the pivot. The type of aggregation returned in each row is shown by the dimension_values which are set to "RESERVED_".',
        ),
      ),
      dimensionHeaders: v.pipe(
        v.array(DimensionHeaderSchema),
        v.description(
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runPivotReport". Useful to distinguish between response types in JSON.',
        ),
      ),
      metadata: v.pipe(ResponseMetaDataSchema, v.description('Metadata for the report.')),
      metricHeaders: v.pipe(
        v.array(MetricHeaderSchema),
        v.description(
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
        ),
      ),
      pivotHeaders: v.pipe(
        v.array(PivotHeaderSchema),
        v.description(
          'Summarizes the columns and rows created by a pivot. Each pivot in the request produces one header in the response. If we have a request like this: "pivots": [{ "fieldNames": ["country", "city"] }, { "fieldNames": "eventName" }] We will have the following `pivotHeaders` in the response: "pivotHeaders" : [{ "dimensionHeaders": [{ "dimensionValues": [ { "value": "United Kingdom" }, { "value": "London" } ] }, { "dimensionValues": [ { "value": "Japan" }, { "value": "Osaka" } ] }] }, { "dimensionHeaders": [{ "dimensionValues": [{ "value": "session_start" }] }, { "dimensionValues": [{ "value": "scroll" }] }] }]',
        ),
      ),
      propertyQuota: v.pipe(
        PropertyQuotaSchema,
        v.description("This Analytics Property's quota state including this request."),
      ),
      rows: v.pipe(
        v.array(RowSchema),
        v.description('Rows of dimension value combinations and metric values in the report.'),
      ),
    }),
  ),
  v.description('The response pivot report table corresponding to a pivot request.'),
)

export type RunPivotReportResponse = v.InferOutput<typeof RunPivotReportResponseSchema>

export const BatchRunPivotReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunPivotReports". Useful to distinguish between response types in JSON.',
        ),
      ),
      pivotReports: v.pipe(
        v.array(RunPivotReportResponseSchema),
        v.description('Individual responses. Each response has a separate pivot report request.'),
      ),
    }),
  ),
  v.description('The batch response containing multiple pivot reports.'),
)

export type BatchRunPivotReportsResponse = v.InferOutput<typeof BatchRunPivotReportsResponseSchema>

export const RunReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      cohortSpec: v.pipe(
        CohortSpecSchema,
        v.description(
          "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
        ),
      ),
      dateRanges: v.pipe(
        v.array(DateRangeSchema),
        v.description(
          'Date ranges of data to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the event data for the overlapping days is included in the response rows for both date ranges. In a cohort request, this `dateRanges` must be unspecified.',
        ),
      ),
      dimensionFilter: v.pipe(
        FilterExpressionSchema,
        v.description(
          'Dimension filters let you ask for only specific dimension values in the report. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
        ),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description('The dimensions requested and displayed.'),
      ),
      keepEmptyRows: v.pipe(
        v.boolean(),
        v.description(
          'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
        ),
      ),
      metricAggregations: v.pipe(
        v.array(
          v.picklist(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']),
        ),
        v.description(
          'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
        ),
      ),
      metricFilter: v.pipe(
        FilterExpressionSchema,
        v.description(
          "The filter clause of metrics. Applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
        ),
      ),
      metrics: v.pipe(v.array(MetricSchema), v.description('The metrics requested and displayed.')),
      offset: v.pipe(
        v.string(),
        v.description(
          'The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
      ),
      orderBys: v.pipe(
        v.array(OrderBySchema),
        v.description('Specifies how rows are ordered in the response.'),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
        ),
      ),
      returnPropertyQuota: v.pipe(
        v.boolean(),
        v.description(
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
        ),
      ),
    }),
  ),
  v.description('The request to generate a report.'),
)

export type RunReportRequest = v.InferOutput<typeof RunReportRequestSchema>

export const BatchRunReportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(RunReportRequestSchema),
        v.description(
          'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
        ),
      ),
    }),
  ),
  v.description('The batch request containing multiple report requests.'),
)

export type BatchRunReportsRequest = v.InferOutput<typeof BatchRunReportsRequestSchema>

export const RunReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      dimensionHeaders: v.pipe(
        v.array(DimensionHeaderSchema),
        v.description(
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runReport". Useful to distinguish between response types in JSON.',
        ),
      ),
      maximums: v.pipe(
        v.array(RowSchema),
        v.description('If requested, the maximum values of metrics.'),
      ),
      metadata: v.pipe(ResponseMetaDataSchema, v.description('Metadata for the report.')),
      metricHeaders: v.pipe(
        v.array(MetricHeaderSchema),
        v.description(
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
        ),
      ),
      minimums: v.pipe(
        v.array(RowSchema),
        v.description('If requested, the minimum values of metrics.'),
      ),
      propertyQuota: v.pipe(
        PropertyQuotaSchema,
        v.description("This Analytics Property's quota state including this request."),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
      ),
      rows: v.pipe(
        v.array(RowSchema),
        v.description('Rows of dimension value combinations and metric values in the report.'),
      ),
      totals: v.pipe(
        v.array(RowSchema),
        v.description('If requested, the totaled values of metrics.'),
      ),
    }),
  ),
  v.description('The response report table corresponding to a request.'),
)

export type RunReportResponse = v.InferOutput<typeof RunReportResponseSchema>

export const BatchRunReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunReports". Useful to distinguish between response types in JSON.',
        ),
      ),
      reports: v.pipe(
        v.array(RunReportResponseSchema),
        v.description('Individual responses. Each response has a separate report request.'),
      ),
    }),
  ),
  v.description('The batch response containing multiple reports.'),
)

export type BatchRunReportsResponse = v.InferOutput<typeof BatchRunReportsResponseSchema>

export const CheckCompatibilityRequestSchema = v.pipe(
  v.partial(
    v.object({
      compatibilityFilter: v.pipe(
        v.picklist(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']),
        v.description(
          'Filters the dimensions and metrics in the response to just this compatibility. Commonly used as `”compatibilityFilter”: “COMPATIBLE”` to only return compatible dimensions & metrics.',
        ),
      ),
      dimensionFilter: v.pipe(
        FilterExpressionSchema,
        v.description(
          'The filter clause of dimensions. `dimensionFilter` should be the same value as in your `runReport` request.',
        ),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description(
          'The dimensions in this report. `dimensions` should be the same value as in your `runReport` request.',
        ),
      ),
      metricFilter: v.pipe(
        FilterExpressionSchema,
        v.description(
          'The filter clause of metrics. `metricFilter` should be the same value as in your `runReport` request',
        ),
      ),
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'The metrics in this report. `metrics` should be the same value as in your `runReport` request.',
        ),
      ),
    }),
  ),
  v.description(
    "The request for compatibility information for a report's dimensions and metrics. Check compatibility provides a preview of the compatibility of a report; fields shared with the `runReport` request should be the same values as in your `runReport` request.",
  ),
)

export type CheckCompatibilityRequest = v.InferOutput<typeof CheckCompatibilityRequestSchema>

export const DimensionMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiName: v.pipe(
        v.string(),
        v.description(
          "This dimension's name. Useable in [Dimension](#Dimension)'s `name`. For example, `eventName`.",
        ),
      ),
      category: v.pipe(
        v.string(),
        v.description(
          'The display name of the category that this dimension belongs to. Similar dimensions and metrics are categorized together.',
        ),
      ),
      customDefinition: v.pipe(
        v.boolean(),
        v.description(
          'True if the dimension is custom to this property. This includes user, event, & item scoped custom dimensions; to learn more about custom dimensions, see https://support.google.com/analytics/answer/14240153. This also include custom channel groups; to learn more about custom channel groups, see https://support.google.com/analytics/answer/13051316.',
        ),
      ),
      deprecatedApiNames: v.pipe(
        v.array(v.string()),
        v.description(
          'Still usable but deprecated names for this dimension. If populated, this dimension is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the dimension will be available only by `apiName`.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of how this dimension is used and calculated.'),
      ),
      uiName: v.pipe(
        v.string(),
        v.description(
          "This dimension's name within the Google Analytics user interface. For example, `Event name`.",
        ),
      ),
    }),
  ),
  v.description('Explains a dimension.'),
)

export type DimensionMetadata = v.InferOutput<typeof DimensionMetadataSchema>

export const DimensionCompatibilitySchema = v.pipe(
  v.partial(
    v.object({
      compatibility: v.pipe(
        v.picklist(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']),
        v.description(
          'The compatibility of this dimension. If the compatibility is COMPATIBLE, this dimension can be successfully added to the report.',
        ),
      ),
      dimensionMetadata: v.pipe(
        DimensionMetadataSchema,
        v.description(
          'The dimension metadata contains the API name for this compatibility information. The dimension metadata also contains other helpful information like the UI name and description.',
        ),
      ),
    }),
  ),
  v.description('The compatibility for a single dimension.'),
)

export type DimensionCompatibility = v.InferOutput<typeof DimensionCompatibilitySchema>

export const MetricMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiName: v.pipe(
        v.string(),
        v.description(
          "A metric name. Useable in [Metric](#Metric)'s `name`. For example, `eventCount`.",
        ),
      ),
      blockedReasons: v.pipe(
        v.array(
          v.picklist(['BLOCKED_REASON_UNSPECIFIED', 'NO_REVENUE_METRICS', 'NO_COST_METRICS']),
        ),
        v.description(
          'If reasons are specified, your access is blocked to this metric for this property. API requests from you to this property for this metric will succeed; however, the report will contain only zeros for this metric. API requests with metric filters on blocked metrics will fail. If reasons are empty, you have access to this metric. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
        ),
      ),
      category: v.pipe(
        v.string(),
        v.description(
          'The display name of the category that this metrics belongs to. Similar dimensions and metrics are categorized together.',
        ),
      ),
      customDefinition: v.pipe(
        v.boolean(),
        v.description('True if the metric is a custom metric for this property.'),
      ),
      deprecatedApiNames: v.pipe(
        v.array(v.string()),
        v.description(
          'Still usable but deprecated names for this metric. If populated, this metric is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the metric will be available only by `apiName`.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of how this metric is used and calculated.'),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          "The mathematical expression for this derived metric. Can be used in [Metric](#Metric)'s `expression` field for equivalent reports. Most metrics are not expressions, and for non-expressions, this field is empty.",
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of this metric.'),
      ),
      uiName: v.pipe(
        v.string(),
        v.description(
          "This metric's name within the Google Analytics user interface. For example, `Event count`.",
        ),
      ),
    }),
  ),
  v.description('Explains a metric.'),
)

export type MetricMetadata = v.InferOutput<typeof MetricMetadataSchema>

export const MetricCompatibilitySchema = v.pipe(
  v.partial(
    v.object({
      compatibility: v.pipe(
        v.picklist(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']),
        v.description(
          'The compatibility of this metric. If the compatibility is COMPATIBLE, this metric can be successfully added to the report.',
        ),
      ),
      metricMetadata: v.pipe(
        MetricMetadataSchema,
        v.description(
          'The metric metadata contains the API name for this compatibility information. The metric metadata also contains other helpful information like the UI name and description.',
        ),
      ),
    }),
  ),
  v.description('The compatibility for a single metric.'),
)

export type MetricCompatibility = v.InferOutput<typeof MetricCompatibilitySchema>

export const CheckCompatibilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      dimensionCompatibilities: v.pipe(
        v.array(DimensionCompatibilitySchema),
        v.description('The compatibility of each dimension.'),
      ),
      metricCompatibilities: v.pipe(
        v.array(MetricCompatibilitySchema),
        v.description('The compatibility of each metric.'),
      ),
    }),
  ),
  v.description('The compatibility response with the compatibility of each dimension & metric.'),
)

export type CheckCompatibilityResponse = v.InferOutput<typeof CheckCompatibilityResponseSchema>

export const ListAudienceExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      audienceExports: v.pipe(
        v.array(AudienceExportSchema),
        v.description('Each audience export for a property.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('A list of all audience exports for a property.'),
)

export type ListAudienceExportsResponse = v.InferOutput<typeof ListAudienceExportsResponseSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(DimensionMetadataSchema),
        v.description('The dimension descriptions.'),
      ),
      metrics: v.pipe(v.array(MetricMetadataSchema), v.description('The metric descriptions.')),
      name: v.pipe(v.string(), v.description('Resource name of this metadata.')),
    }),
  ),
  v.description('The dimensions, metrics and comparisons currently accepted in reporting methods.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MinuteRangeSchema = v.pipe(
  v.partial(
    v.object({
      endMinutesAgo: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The inclusive end minute for the query as a number of minutes before now. Cannot be before `startMinutesAgo`. For example, `"endMinutesAgo": 15` specifies the report should include event data from prior to 15 minutes ago. If unspecified, `endMinutesAgo` is defaulted to 0. Standard Analytics properties can request any minute in the last 30 minutes of event data (`endMinutesAgo <= 29`), and 360 Analytics properties can request any minute in the last 60 minutes of event data (`endMinutesAgo <= 59`).',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Assigns a name to this minute range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, minute ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
        ),
      ),
      startMinutesAgo: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The inclusive start minute for the query as a number of minutes before now. For example, `"startMinutesAgo": 29` specifies the report should include event data from 29 minutes ago and after. Cannot be after `endMinutesAgo`. If unspecified, `startMinutesAgo` is defaulted to 29. Standard Analytics properties can request up to the last 30 minutes of event data (`startMinutesAgo <= 29`), and 360 Analytics properties can request up to the last 60 minutes of event data (`startMinutesAgo <= 59`).',
        ),
      ),
    }),
  ),
  v.description(
    'A contiguous set of minutes: `startMinutesAgo`, `startMinutesAgo + 1`, ..., `endMinutesAgo`. Requests are allowed up to 2 minute ranges.',
  ),
)

export type MinuteRange = v.InferOutput<typeof MinuteRangeSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const QueryAudienceExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.description(
          "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
        ),
      ),
      offset: v.pipe(
        v.string(),
        v.description(
          'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
      ),
    }),
  ),
  v.description('A request to list users in an audience export.'),
)

export type QueryAudienceExportRequest = v.InferOutput<typeof QueryAudienceExportRequestSchema>

export const V1betaAudienceDimensionValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('Value as a string if the dimension type is a string.'),
      ),
    }),
  ),
  v.description('The value of a dimension.'),
)

export type V1betaAudienceDimensionValue = v.InferOutput<typeof V1betaAudienceDimensionValueSchema>

export const V1betaAudienceRowSchema = v.pipe(
  v.partial(
    v.object({
      dimensionValues: v.pipe(
        v.array(V1betaAudienceDimensionValueSchema),
        v.description(
          'Each dimension value attribute for an audience user. One dimension value will be added for each dimension column requested.',
        ),
      ),
    }),
  ),
  v.description('Dimension value attributes for the audience user row.'),
)

export type V1betaAudienceRow = v.InferOutput<typeof V1betaAudienceRowSchema>

export const QueryAudienceExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      audienceExport: v.pipe(
        AudienceExportSchema,
        v.description(
          'Configuration data about AudienceExport being queried. Returned to help interpret the audience rows in this response. For example, the dimensions in this AudienceExport correspond to the columns in the AudienceRows.',
        ),
      ),
      audienceRows: v.pipe(
        v.array(V1betaAudienceRowSchema),
        v.description(
          "Rows for each user in an audience export. The number of rows in this response will be less than or equal to request's page size.",
        ),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of rows in the AudienceExport result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
      ),
    }),
  ),
  v.description('A list of users in an audience export.'),
)

export type QueryAudienceExportResponse = v.InferOutput<typeof QueryAudienceExportResponseSchema>

export const RunRealtimeReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      dimensionFilter: v.pipe(
        FilterExpressionSchema,
        v.description('The filter clause of dimensions. Metrics cannot be used in this filter.'),
      ),
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description('The dimensions requested and displayed.'),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value.",
        ),
      ),
      metricAggregations: v.pipe(
        v.array(
          v.picklist(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']),
        ),
        v.description(
          'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
        ),
      ),
      metricFilter: v.pipe(
        FilterExpressionSchema,
        v.description(
          'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Dimensions cannot be used in this filter.',
        ),
      ),
      metrics: v.pipe(v.array(MetricSchema), v.description('The metrics requested and displayed.')),
      minuteRanges: v.pipe(
        v.array(MinuteRangeSchema),
        v.description(
          'The minute ranges of event data to read. If unspecified, one minute range for the last 30 minutes will be used. If multiple minute ranges are requested, each response row will contain a zero based minute range index. If two minute ranges overlap, the event data for the overlapping minutes is included in the response rows for both minute ranges.',
        ),
      ),
      orderBys: v.pipe(
        v.array(OrderBySchema),
        v.description('Specifies how rows are ordered in the response.'),
      ),
      returnPropertyQuota: v.pipe(
        v.boolean(),
        v.description(
          "Toggles whether to return the current state of this Analytics Property's Realtime quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
        ),
      ),
    }),
  ),
  v.description('The request to generate a realtime report.'),
)

export type RunRealtimeReportRequest = v.InferOutput<typeof RunRealtimeReportRequestSchema>

export const RunRealtimeReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      dimensionHeaders: v.pipe(
        v.array(DimensionHeaderSchema),
        v.description(
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runRealtimeReport". Useful to distinguish between response types in JSON.',
        ),
      ),
      maximums: v.pipe(
        v.array(RowSchema),
        v.description('If requested, the maximum values of metrics.'),
      ),
      metricHeaders: v.pipe(
        v.array(MetricHeaderSchema),
        v.description(
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
        ),
      ),
      minimums: v.pipe(
        v.array(RowSchema),
        v.description('If requested, the minimum values of metrics.'),
      ),
      propertyQuota: v.pipe(
        PropertyQuotaSchema,
        v.description("This Analytics Property's Realtime quota state including this request."),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response and the `limit` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows.',
        ),
      ),
      rows: v.pipe(
        v.array(RowSchema),
        v.description('Rows of dimension value combinations and metric values in the report.'),
      ),
      totals: v.pipe(
        v.array(RowSchema),
        v.description('If requested, the totaled values of metrics.'),
      ),
    }),
  ),
  v.description('The response realtime report table corresponding to a request.'),
)

export type RunRealtimeReportResponse = v.InferOutput<typeof RunRealtimeReportResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AudienceExportSchema,
})

export const postV1betaNameQueryHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: QueryAudienceExportRequestSchema,
  response: QueryAudienceExportResponseSchema,
})

export const getV1betaParentAudienceExportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAudienceExportsResponseSchema,
})

export const postV1betaParentAudienceExportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AudienceExportSchema,
  response: OperationSchema,
})

export const postV1betaPropertyBatchRunPivotReportsHandler = defineHandler({
  param: v.object({ property: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchRunPivotReportsRequestSchema,
  response: BatchRunPivotReportsResponseSchema,
})

export const postV1betaPropertyBatchRunReportsHandler = defineHandler({
  param: v.object({ property: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchRunReportsRequestSchema,
  response: BatchRunReportsResponseSchema,
})

export const postV1betaPropertyCheckCompatibilityHandler = defineHandler({
  param: v.object({ property: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CheckCompatibilityRequestSchema,
  response: CheckCompatibilityResponseSchema,
})

export const postV1betaPropertyRunPivotReportHandler = defineHandler({
  param: v.object({ property: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RunPivotReportRequestSchema,
  response: RunPivotReportResponseSchema,
})

export const postV1betaPropertyRunRealtimeReportHandler = defineHandler({
  param: v.object({ property: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RunRealtimeReportRequestSchema,
  response: RunRealtimeReportResponseSchema,
})

export const postV1betaPropertyRunReportHandler = defineHandler({
  param: v.object({ property: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RunReportRequestSchema,
  response: RunReportResponseSchema,
})
