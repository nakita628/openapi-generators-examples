import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ActiveMetricRestrictionSchema = type({
  'metricName?': type('string').describe('The name of the restricted metric.'),
  'restrictedMetricTypes?': type(
    "'RESTRICTED_METRIC_TYPE_UNSPECIFIED' | 'COST_DATA' | 'REVENUE_DATA'",
  )
    .array()
    .describe("The reason for this metric's restriction."),
}).describe('A metric actively restricted in creating the report.')

export type ActiveMetricRestriction = typeof ActiveMetricRestrictionSchema.infer

export const V1betaAudienceDimensionSchema = type({
  'dimensionName?': type('string').describe(
    'Optional. The API name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-api-schema#dimensions) for the list of dimension names.',
  ),
}).describe(
  'An audience dimension is a user attribute. Specific user attributed are requested and then later returned in the `QueryAudienceExportResponse`.',
)

export type V1betaAudienceDimension = typeof V1betaAudienceDimensionSchema.infer

export const AudienceExportSchema = type({
  'audience?': type('string').describe(
    'Required. The audience resource name. This resource name identifies the audience being listed and is shared between the Analytics Data & Admin APIs. Format: `properties/{property}/audiences/{audience}`',
  ),
  'audienceDisplayName?': type('string').describe(
    'Output only. The descriptive display name for this audience. For example, "Purchasers".',
  ),
  'beginCreatingTime?': type('string').describe(
    'Output only. The time when CreateAudienceExport was called and the AudienceExport began the `CREATING` state.',
  ),
  'creationQuotaTokensCharged?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Output only. The total quota tokens charged during creation of the AudienceExport. Because this token count is based on activity from the `CREATING` state, this tokens charged will be fixed once an AudienceExport enters the `ACTIVE` or `FAILED` states.',
  ),
  'dimensions?': type(V1betaAudienceDimensionSchema)
    .array()
    .describe('Required. The dimensions requested and displayed in the query response.'),
  'errorMessage?': type('string').describe(
    'Output only. Error message is populated when an audience export fails during creation. A common reason for such a failure is quota exhaustion.',
  ),
  'name?': type('string').describe(
    'Output only. Identifier. The audience export resource name assigned during creation. This resource name identifies this `AudienceExport`. Format: `properties/{property}/audienceExports/{audience_export}`',
  ),
  'percentageCompleted?': type('number').describe(
    'Output only. The percentage completed for this audience export ranging between 0 to 100.',
  ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The total number of rows in the AudienceExport result.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'FAILED'").describe(
    'Output only. The current state for this AudienceExport.',
  ),
}).describe(
  "An audience export is a list of users in an audience at the time of the list's creation. One audience may have multiple audience exports created for different days.",
)

export type AudienceExport = typeof AudienceExportSchema.infer

export const AudienceListMetadataSchema = type({}).describe('This metadata is currently blank.')

export type AudienceListMetadata = typeof AudienceListMetadataSchema.infer

export const CohortReportSettingsSchema = type({
  'accumulate?': type('boolean').describe(
    'If true, accumulates the result from first touch day to the end day. Not supported in `RunReportRequest`.',
  ),
}).describe('Optional settings of a cohort report.')

export type CohortReportSettings = typeof CohortReportSettingsSchema.infer

export const DateRangeSchema = type({
  'endDate?': type('string').describe(
    "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `start_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
  ),
  'name?': type('string').describe(
    'Assigns a name to this date range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
  ),
  'startDate?': type('string').describe(
    "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `end_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
  ),
}).describe(
  'A contiguous set of days: `startDate`, `startDate + 1`, ..., `endDate`. Requests are allowed up to 4 date ranges.',
)

export type DateRange = typeof DateRangeSchema.infer

export const CohortSchema = type({
  'dateRange?': DateRangeSchema.describe(
    "The cohort selects users whose first touch date is between start date and end date defined in the `dateRange`. This `dateRange` does not specify the full date range of event data that is present in a cohort report. In a cohort report, this `dateRange` is extended by the granularity and offset present in the `cohortsRange`; event data for the extended reporting date range is present in a cohort report. In a cohort request, this `dateRange` is required and the `dateRanges` in the `RunReportRequest` or `RunPivotReportRequest` must be unspecified. This `dateRange` should generally be aligned with the cohort's granularity. If `CohortsRange` uses daily granularity, this `dateRange` can be a single day. If `CohortsRange` uses weekly granularity, this `dateRange` can be aligned to a week boundary, starting at Sunday and ending Saturday. If `CohortsRange` uses monthly granularity, this `dateRange` can be aligned to a month, starting at the first and ending on the last day of the month.",
  ),
  'dimension?': type('string').describe(
    'Dimension used by the cohort. Required and only supports `firstSessionDate`.',
  ),
  'name?': type('string').describe(
    'Assigns a name to this cohort. The dimension `cohort` is valued to this name in a report response. If set, cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named by their zero based index `cohort_0`, `cohort_1`, etc.',
  ),
}).describe(
  'Defines a cohort selection criteria. A cohort is a group of users who share a common characteristic. For example, users with the same `firstSessionDate` belong to the same cohort.',
)

export type Cohort = typeof CohortSchema.infer

export const CohortsRangeSchema = type({
  'endOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. `endOffset` specifies the end date of the extended reporting date range for a cohort report. `endOffset` can be any positive integer but is commonly set to 5 to 10 so that reports contain data on the cohort for the next several granularity time periods. If `granularity` is `DAILY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset` days. If `granularity` is `WEEKLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 7` days. If `granularity` is `MONTHLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 30` days.',
  ),
  'granularity?': type("'GRANULARITY_UNSPECIFIED' | 'DAILY' | 'WEEKLY' | 'MONTHLY'").describe(
    'Required. The granularity used to interpret the `startOffset` and `endOffset` for the extended reporting date range for a cohort report.',
  ),
  'startOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '`startOffset` specifies the start date of the extended reporting date range for a cohort report. `startOffset` is commonly set to 0 so that reports contain data from the acquisition of the cohort forward. If `granularity` is `DAILY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset` days. If `granularity` is `WEEKLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 7` days. If `granularity` is `MONTHLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 30` days.',
  ),
}).describe(
  'Configures the extended reporting date range for a cohort report. Specifies an offset duration to follow the cohorts over.',
)

export type CohortsRange = typeof CohortsRangeSchema.infer

export const CohortSpecSchema = type({
  'cohortReportSettings?': CohortReportSettingsSchema.describe(
    'Optional settings for a cohort report.',
  ),
  'cohorts?': type(CohortSchema)
    .array()
    .describe(
      'Defines the selection criteria to group users into cohorts. Most cohort reports define only a single cohort. If multiple cohorts are specified, each cohort can be recognized in the report by their name.',
    ),
  'cohortsRange?': CohortsRangeSchema.describe(
    'Cohort reports follow cohorts over an extended reporting date range. This range specifies an offset duration to follow the cohorts over.',
  ),
}).describe(
  'The specification of cohorts for a cohort report. Cohort reports create a time series of user retention for the cohort. For example, you could select the cohort of users that were acquired in the first week of September and follow that cohort for the next six weeks. Selecting the users acquired in the first week of September cohort is specified in the `cohort` object. Following that cohort for the next six weeks is specified in the `cohortsRange` object. For examples, see [Cohort Report Examples](https://developers.google.com/analytics/devguides/reporting/data/v1/advanced#cohort_report_examples). The report response could show a weekly time series where say your app has retained 60% of this cohort after three weeks and 25% of this cohort after six weeks. These two percentages can be calculated by the metric `cohortActiveUsers/cohortTotalUsers` and will be separate rows in the report.',
)

export type CohortSpec = typeof CohortSpecSchema.infer

export const NumericValueSchema = type({
  'doubleValue?': type('number').describe('Double value'),
  'int64Value?': type('string').describe('Integer value'),
}).describe('To represent a number.')

export type NumericValue = typeof NumericValueSchema.infer

export const BetweenFilterSchema = type({
  'fromValue?': NumericValueSchema.describe('Begins with this number.'),
  'toValue?': NumericValueSchema.describe('Ends with this number.'),
}).describe('To express that the result needs to be between two numbers (inclusive).')

export type BetweenFilter = typeof BetweenFilterSchema.infer

export const InListFilterSchema = type({
  'caseSensitive?': type('boolean').describe('If true, the string value is case sensitive.'),
  'values?': type('string[]').describe('The list of string values. Must be non-empty.'),
}).describe('The result needs to be in a list of string values.')

export type InListFilter = typeof InListFilterSchema.infer

export const NumericFilterSchema = type({
  'operation?': type(
    "'OPERATION_UNSPECIFIED' | 'EQUAL' | 'LESS_THAN' | 'LESS_THAN_OR_EQUAL' | 'GREATER_THAN' | 'GREATER_THAN_OR_EQUAL'",
  ).describe('The operation type for this filter.'),
  'value?': NumericValueSchema.describe('A numeric value or a date value.'),
}).describe('Filters for numeric or date values.')

export type NumericFilter = typeof NumericFilterSchema.infer

export const StringFilterSchema = type({
  'caseSensitive?': type('boolean').describe('If true, the string value is case sensitive.'),
  'matchType?': type(
    "'MATCH_TYPE_UNSPECIFIED' | 'EXACT' | 'BEGINS_WITH' | 'ENDS_WITH' | 'CONTAINS' | 'FULL_REGEXP' | 'PARTIAL_REGEXP'",
  ).describe('The match type for this filter.'),
  'value?': type('string').describe('The string value used for the matching.'),
}).describe('The filter for string')

export type StringFilter = typeof StringFilterSchema.infer

export const FilterSchema = type({
  'betweenFilter?': BetweenFilterSchema.describe('A filter for two values.'),
  'fieldName?': type('string').describe(
    "The dimension name or metric name. In most methods, dimensions & metrics can be used for the first time in this field. However in a RunPivotReportRequest, this field must be additionally specified by name in the RunPivotReportRequest's dimensions or metrics.",
  ),
  'inListFilter?': InListFilterSchema.describe('A filter for in list values.'),
  'numericFilter?': NumericFilterSchema.describe('A filter for numeric or date values.'),
  'stringFilter?': StringFilterSchema.describe('Strings related filter.'),
}).describe('An expression to filter dimension or metric values.')

export type Filter = typeof FilterSchema.infer

export const FilterExpressionSchema = scope({
  FilterSchema: FilterSchema,
  FilterExpressionSchema: [
    {
      'andGroup?': [
        'FilterExpressionListSchema',
        '@',
        'The FilterExpressions in and_group have an AND relationship.',
      ],
      'filter?': [
        'FilterSchema',
        '@',
        "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
      ],
      'notExpression?': [
        'FilterExpressionSchema',
        '@',
        'The FilterExpression is NOT of not_expression.',
      ],
      'orGroup?': [
        'FilterExpressionListSchema',
        '@',
        'The FilterExpressions in or_group have an OR relationship.',
      ],
    },
    '@',
    'To express dimension or metric filters. The fields in the same FilterExpression need to be either all dimensions or all metrics.',
  ],
  FilterExpressionListSchema: [
    { 'expressions?': ['FilterExpressionSchema[]', '@', 'A list of filter expressions.'] },
    '@',
    'A list of filter expressions.',
  ],
}).export().FilterExpressionSchema

export type FilterExpression = typeof FilterExpressionSchema.infer

export const FilterExpressionListSchema = scope({
  FilterSchema: FilterSchema,
  FilterExpressionSchema: [
    {
      'andGroup?': [
        'FilterExpressionListSchema',
        '@',
        'The FilterExpressions in and_group have an AND relationship.',
      ],
      'filter?': [
        'FilterSchema',
        '@',
        "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
      ],
      'notExpression?': [
        'FilterExpressionSchema',
        '@',
        'The FilterExpression is NOT of not_expression.',
      ],
      'orGroup?': [
        'FilterExpressionListSchema',
        '@',
        'The FilterExpressions in or_group have an OR relationship.',
      ],
    },
    '@',
    'To express dimension or metric filters. The fields in the same FilterExpression need to be either all dimensions or all metrics.',
  ],
  FilterExpressionListSchema: [
    { 'expressions?': ['FilterExpressionSchema[]', '@', 'A list of filter expressions.'] },
    '@',
    'A list of filter expressions.',
  ],
}).export().FilterExpressionListSchema

export type FilterExpressionList = typeof FilterExpressionListSchema.infer

export const ConcatenateExpressionSchema = type({
  'delimiter?': type('string').describe(
    'The delimiter placed between dimension names. Delimiters are often single characters such as "|" or "," but can be longer strings. If a dimension value contains the delimiter, both will be present in response with no distinction. For example if dimension 1 value = "US,FR", dimension 2 value = "JP", and delimiter = ",", then the response will contain "US,FR,JP".',
  ),
  'dimensionNames?': type('string[]').describe(
    'Names of dimensions. The names must refer back to names in the dimensions field of the request.',
  ),
}).describe('Used to combine dimension values to a single dimension.')

export type ConcatenateExpression = typeof ConcatenateExpressionSchema.infer

export const CaseExpressionSchema = type({
  'dimensionName?': type('string').describe(
    'Name of a dimension. The name must refer back to a name in dimensions field of the request.',
  ),
}).describe('Used to convert a dimension value to a single case.')

export type CaseExpression = typeof CaseExpressionSchema.infer

export const DimensionExpressionSchema = type({
  'concatenate?': ConcatenateExpressionSchema.describe(
    'Used to combine dimension values to a single dimension. For example, dimension "country, city": concatenate(country, ", ", city).',
  ),
  'lowerCase?': CaseExpressionSchema.describe('Used to convert a dimension value to lower case.'),
  'upperCase?': CaseExpressionSchema.describe('Used to convert a dimension value to upper case.'),
}).describe(
  'Used to express a dimension which is the result of a formula of multiple dimensions. Example usages: 1) lower_case(dimension) 2) concatenate(dimension1, symbol, dimension2).',
)

export type DimensionExpression = typeof DimensionExpressionSchema.infer

export const DimensionSchema = type({
  'dimensionExpression?': DimensionExpressionSchema.describe(
    'One dimension can be the result of an expression of multiple dimensions. For example, dimension "country, city": concatenate(country, ", ", city).',
  ),
  'name?': type('string').describe(
    'The name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) for the list of dimension names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#dimensions) for the list of dimension names supported by the `runRealtimeReport` method. See [Funnel Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#dimensions) for the list of dimension names supported by the `runFunnelReport` method. If `dimensionExpression` is specified, `name` can be any string that you would like within the allowed character set. For example if a `dimensionExpression` concatenates `country` and `city`, you could call that dimension `countryAndCity`. Dimension names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Dimensions are referenced by `name` in `dimensionFilter`, `orderBys`, `dimensionExpression`, and `pivots`.',
  ),
}).describe(
  'Dimensions are attributes of your data. For example, the dimension city indicates the city from which an event originates. Dimension values in report responses are strings; for example, the city could be "Paris" or "New York". Requests are allowed up to 9 dimensions.',
)

export type Dimension = typeof DimensionSchema.infer

export const MetricSchema = type({
  'expression?': type('string').describe(
    'A mathematical expression for derived metrics. For example, the metric Event count per user is `eventCount/totalUsers`.',
  ),
  'invisible?': type('boolean').describe(
    'Indicates if a metric is invisible in the report response. If a metric is invisible, the metric will not produce a column in the response, but can be used in `metricFilter`, `orderBys`, or a metric `expression`.',
  ),
  'name?': type('string').describe(
    "The name of the metric. See the [API Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) for the list of metric names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#metrics) for the list of metric names supported by the `runRealtimeReport` method. See [Funnel Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#metrics) for the list of metric names supported by the `runFunnelReport` method. If `expression` is specified, `name` can be any string that you would like within the allowed character set. For example if `expression` is `screenPageViews/sessions`, you could call that metric's name = `viewsPerSession`. Metric names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Metrics are referenced by `name` in `metricFilter`, `orderBys`, and metric `expression`.",
  ),
}).describe(
  'The quantitative measurements of a report. For example, the metric `eventCount` is the total number of events. Requests are allowed up to 10 metrics.',
)

export type Metric = typeof MetricSchema.infer

export const DimensionOrderBySchema = type({
  'dimensionName?': type('string').describe('A dimension name in the request to order by.'),
  'orderType?': type(
    "'ORDER_TYPE_UNSPECIFIED' | 'ALPHANUMERIC' | 'CASE_INSENSITIVE_ALPHANUMERIC' | 'NUMERIC'",
  ).describe('Controls the rule for dimension value ordering.'),
}).describe('Sorts by dimension values.')

export type DimensionOrderBy = typeof DimensionOrderBySchema.infer

export const MetricOrderBySchema = type({
  'metricName?': type('string').describe('A metric name in the request to order by.'),
}).describe('Sorts by metric values.')

export type MetricOrderBy = typeof MetricOrderBySchema.infer

export const PivotSelectionSchema = type({
  'dimensionName?': type('string').describe('Must be a dimension name from the request.'),
  'dimensionValue?': type('string').describe(
    'Order by only when the named dimension is this value.',
  ),
}).describe(
  'A pair of dimension names and values. Rows with this dimension pivot pair are ordered by the metric\'s value. For example if pivots = {{"browser", "Chrome"}} and metric_name = "Sessions", then the rows will be sorted based on Sessions in Chrome. ---------|----------|----------------|----------|---------------- | Chrome | Chrome | Safari | Safari ---------|----------|----------------|----------|---------------- Country | Sessions | Pages/Sessions | Sessions | Pages/Sessions ---------|----------|----------------|----------|---------------- US | 2 | 2 | 3 | 1 ---------|----------|----------------|----------|---------------- Canada | 3 | 1 | 4 | 1 ---------|----------|----------------|----------|----------------',
)

export type PivotSelection = typeof PivotSelectionSchema.infer

export const PivotOrderBySchema = type({
  'metricName?': type('string').describe(
    'In the response to order by, order rows by this column. Must be a metric name from the request.',
  ),
  'pivotSelections?': type(PivotSelectionSchema)
    .array()
    .describe(
      "Used to select a dimension name and value pivot. If multiple pivot selections are given, the sort occurs on rows where all pivot selection dimension name and value pairs match the row's dimension name and value pair.",
    ),
}).describe('Sorts by a pivot column group.')

export type PivotOrderBy = typeof PivotOrderBySchema.infer

export const OrderBySchema = type({
  'desc?': type('boolean').describe('If true, sorts by descending order.'),
  'dimension?': DimensionOrderBySchema.describe("Sorts results by a dimension's values."),
  'metric?': MetricOrderBySchema.describe("Sorts results by a metric's values."),
  'pivot?': PivotOrderBySchema.describe(
    "Sorts results by a metric's values within a pivot column group.",
  ),
}).describe(
  'Order bys define how rows will be sorted in the response. For example, ordering rows by descending event count is one ordering, and ordering rows by the event name string is a different ordering.',
)

export type OrderBy = typeof OrderBySchema.infer

export const PivotSchema = type({
  'fieldNames?': type('string[]').describe(
    'Dimension names for visible columns in the report response. Including "dateRange" produces a date range column; for each row in the response, dimension values in the date range column will indicate the corresponding date range from the request.',
  ),
  'limit?': type('string').describe(
    'The number of unique combinations of dimension values to return in this pivot. The `limit` parameter is required. A `limit` of 10,000 is common for single pivot requests. The product of the `limit` for each `pivot` in a `RunPivotReportRequest` must not exceed 250,000. For example, a two pivot request with `limit: 1000` in each pivot will fail because the product is `1,000,000`.',
  ),
  'metricAggregations?': type(
    "'METRIC_AGGREGATION_UNSPECIFIED' | 'TOTAL' | 'MINIMUM' | 'MAXIMUM' | 'COUNT'",
  )
    .array()
    .describe(
      'Aggregate the metrics by dimensions in this pivot using the specified metric_aggregations.',
    ),
  'offset?': type('string').describe(
    'The row count of the start row. The first row is counted as row 0.',
  ),
  'orderBys?': type(OrderBySchema)
    .array()
    .describe(
      'Specifies how dimensions are ordered in the pivot. In the first Pivot, the OrderBys determine Row and PivotDimensionHeader ordering; in subsequent Pivots, the OrderBys determine only PivotDimensionHeader ordering. Dimensions specified in these OrderBys must be a subset of Pivot.field_names.',
    ),
}).describe('Describes the visible dimension columns and rows in the report response.')

export type Pivot = typeof PivotSchema.infer

export const RunPivotReportRequestSchema = type({
  'cohortSpec?': CohortSpecSchema.describe(
    "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
  ),
  'currencyCode?': type('string').describe(
    'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
  ),
  'dateRanges?': type(DateRangeSchema)
    .array()
    .describe(
      'The date range to retrieve event data for the report. If multiple date ranges are specified, event data from each date range is used in the report. A special dimension with field name "dateRange" can be included in a Pivot\'s field names; if included, the report compares between date ranges. In a cohort request, this `dateRanges` must be unspecified.',
    ),
  'dimensionFilter?': FilterExpressionSchema.describe(
    'The filter clause of dimensions. Dimensions must be requested to be used in this filter. Metrics cannot be used in this filter.',
  ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'The dimensions requested. All defined dimensions must be used by one of the following: dimension_expression, dimension_filter, pivots, order_bys.',
    ),
  'keepEmptyRows?': type('boolean').describe(
    'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
  ),
  'metricFilter?': FilterExpressionSchema.describe(
    'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Metrics must be requested to be used in this filter. Dimensions cannot be used in this filter.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'The metrics requested, at least one metric needs to be specified. All defined metrics must be used by one of the following: metric_expression, metric_filter, order_bys.',
    ),
  'pivots?': type(PivotSchema)
    .array()
    .describe(
      "Describes the visual format of the report's dimensions in columns or rows. The union of the fieldNames (dimension names) in all pivots must be a subset of dimension names defined in Dimensions. No two pivots can share a dimension. A dimension is only visible if it appears in a pivot.",
    ),
  'property?': type('string').describe(
    'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
  ),
  'returnPropertyQuota?': type('boolean').describe(
    "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
  ),
}).describe('The request to generate a pivot report.')

export type RunPivotReportRequest = typeof RunPivotReportRequestSchema.infer

export const BatchRunPivotReportsRequestSchema = type({
  'requests?': type(RunPivotReportRequestSchema)
    .array()
    .describe(
      'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
    ),
}).describe('The batch request containing multiple pivot report requests.')

export type BatchRunPivotReportsRequest = typeof BatchRunPivotReportsRequestSchema.infer

export const DimensionValueSchema = type({
  'value?': type('string').describe('Value as a string if the dimension type is a string.'),
}).describe('The value of a dimension.')

export type DimensionValue = typeof DimensionValueSchema.infer

export const MetricValueSchema = type({
  'value?': type('string').describe('Measurement value. See MetricHeader for type.'),
}).describe('The value of a metric.')

export type MetricValue = typeof MetricValueSchema.infer

export const RowSchema = type({
  'dimensionValues?': type(DimensionValueSchema)
    .array()
    .describe(
      'List of requested dimension values. In a PivotReport, dimension_values are only listed for dimensions included in a pivot.',
    ),
  'metricValues?': type(MetricValueSchema)
    .array()
    .describe('List of requested visible metric values.'),
}).describe(
  'Report data for each row. For example if RunReportRequest contains: ```none "dimensions": [ { "name": "eventName" }, { "name": "countryId" } ], "metrics": [ { "name": "eventCount" } ] ``` One row with \'in_app_purchase\' as the eventName, \'JP\' as the countryId, and 15 as the eventCount, would be: ```none "dimensionValues": [ { "value": "in_app_purchase" }, { "value": "JP" } ], "metricValues": [ { "value": "15" } ] ```',
)

export type Row = typeof RowSchema.infer

export const DimensionHeaderSchema = type({
  'name?': type('string').describe("The dimension's name."),
}).describe(
  'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
)

export type DimensionHeader = typeof DimensionHeaderSchema.infer

export const SamplingMetadataSchema = type({
  'samplesReadCount?': type('string').describe(
    "The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report.",
  ),
  'samplingSpaceSize?': type('string').describe(
    "The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`.",
  ),
}).describe(
  'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. Sampling is the practice of analyzing a subset of all data in order to uncover the meaningful information in the larger data set.',
)

export type SamplingMetadata = typeof SamplingMetadataSchema.infer

export const SchemaRestrictionResponseSchema = type({
  'activeMetricRestrictions?': type(ActiveMetricRestrictionSchema)
    .array()
    .describe(
      "All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.",
    ),
}).describe(
  'The schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
)

export type SchemaRestrictionResponse = typeof SchemaRestrictionResponseSchema.infer

export const ResponseMetaDataSchema = type({
  'currencyCode?': type('string').describe(
    'The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If currency_code was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property\'s current currency_code. Currency codes are string encodings of currency types from the ISO 4217 standard (https://en.wikipedia.org/wiki/ISO_4217); for example "USD", "EUR", "JPY". To learn more, see https://support.google.com/analytics/answer/9796179.',
  ),
  'dataLossFromOtherRow?': type('boolean').describe(
    'If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report. For example, the (other) row could be dropped from the report because the request contains a filter on sessionSource = google. This parameter will still be populated if data loss from other row was present in the input aggregate data used to generate this report. To learn more, see [About the (other) row and data sampling](https://support.google.com/analytics/answer/13208658#reports).',
  ),
  'emptyReason?': type('string').describe(
    'If empty reason is specified, the report is empty for this reason.',
  ),
  'samplingMetadatas?': type(SamplingMetadataSchema)
    .array()
    .describe(
      'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.',
    ),
  'schemaRestrictionResponse?': SchemaRestrictionResponseSchema.describe(
    'Describes the schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
  ),
  'subjectToThresholding?': type('boolean').describe(
    'If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).',
  ),
  'timeZone?': type('string').describe(
    'The property\'s current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
  ),
}).describe("Response's metadata carrying additional information about the report content.")

export type ResponseMetaData = typeof ResponseMetaDataSchema.infer

export const MetricHeaderSchema = type({
  'name?': type('string').describe("The metric's name."),
  'type?': type(
    "'METRIC_TYPE_UNSPECIFIED' | 'TYPE_INTEGER' | 'TYPE_FLOAT' | 'TYPE_SECONDS' | 'TYPE_MILLISECONDS' | 'TYPE_MINUTES' | 'TYPE_HOURS' | 'TYPE_STANDARD' | 'TYPE_CURRENCY' | 'TYPE_FEET' | 'TYPE_MILES' | 'TYPE_METERS' | 'TYPE_KILOMETERS'",
  ).describe("The metric's data type."),
}).describe(
  'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
)

export type MetricHeader = typeof MetricHeaderSchema.infer

export const PivotDimensionHeaderSchema = type({
  'dimensionValues?': type(DimensionValueSchema)
    .array()
    .describe('Values of multiple dimensions in a pivot.'),
}).describe('Summarizes dimension values from a row for this pivot.')

export type PivotDimensionHeader = typeof PivotDimensionHeaderSchema.infer

export const PivotHeaderSchema = type({
  'pivotDimensionHeaders?': type(PivotDimensionHeaderSchema)
    .array()
    .describe(
      'The size is the same as the cardinality of the corresponding dimension combinations.',
    ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The cardinality of the pivot. The total number of rows for this pivot's fields regardless of how the parameters `offset` and `limit` are specified in the request.",
  ),
}).describe("Dimensions' values in a single pivot.")

export type PivotHeader = typeof PivotHeaderSchema.infer

export const QuotaStatusSchema = type({
  'consumed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quota consumed by this request.',
  ),
  'remaining?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quota remaining after this request.',
  ),
}).describe('Current state for a particular quota group.')

export type QuotaStatus = typeof QuotaStatusSchema.infer

export const PropertyQuotaSchema = type({
  'concurrentRequests?': QuotaStatusSchema.describe(
    'Standard Analytics Properties can send up to 10 concurrent requests; Analytics 360 Properties can use up to 50 concurrent requests.',
  ),
  'potentiallyThresholdedRequestsPerHour?': QuotaStatusSchema.describe(
    'Analytics Properties can send up to 120 requests with potentially thresholded dimensions per hour. In a batch request, each report request is individually counted for this quota if the request contains potentially thresholded dimensions.',
  ),
  'serverErrorsPerProjectPerHour?': QuotaStatusSchema.describe(
    'Standard Analytics Properties and cloud project pairs can have up to 10 server errors per hour; Analytics 360 Properties and cloud project pairs can have up to 50 server errors per hour.',
  ),
  'tokensPerDay?': QuotaStatusSchema.describe(
    'Standard Analytics Properties can use up to 200,000 tokens per day; Analytics 360 Properties can use 2,000,000 tokens per day. Most requests consume fewer than 10 tokens.',
  ),
  'tokensPerHour?': QuotaStatusSchema.describe(
    'Standard Analytics Properties can use up to 40,000 tokens per hour; Analytics 360 Properties can use 400,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
  ),
  'tokensPerProjectPerHour?': QuotaStatusSchema.describe(
    'Analytics Properties can use up to 35% of their tokens per project per hour. This amounts to standard Analytics Properties can use up to 14,000 tokens per project per hour, and Analytics 360 Properties can use 140,000 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
  ),
}).describe(
  'Current state of all quotas for this Analytics Property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
)

export type PropertyQuota = typeof PropertyQuotaSchema.infer

export const RunPivotReportResponseSchema = type({
  'aggregates?': type(RowSchema)
    .array()
    .describe(
      'Aggregation of metric values. Can be totals, minimums, or maximums. The returned aggregations are controlled by the metric_aggregations in the pivot. The type of aggregation returned in each row is shown by the dimension_values which are set to "RESERVED_".',
    ),
  'dimensionHeaders?': type(DimensionHeaderSchema)
    .array()
    .describe(
      'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runPivotReport". Useful to distinguish between response types in JSON.',
  ),
  'metadata?': ResponseMetaDataSchema.describe('Metadata for the report.'),
  'metricHeaders?': type(MetricHeaderSchema)
    .array()
    .describe(
      'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    ),
  'pivotHeaders?': type(PivotHeaderSchema)
    .array()
    .describe(
      'Summarizes the columns and rows created by a pivot. Each pivot in the request produces one header in the response. If we have a request like this: "pivots": [{ "fieldNames": ["country", "city"] }, { "fieldNames": "eventName" }] We will have the following `pivotHeaders` in the response: "pivotHeaders" : [{ "dimensionHeaders": [{ "dimensionValues": [ { "value": "United Kingdom" }, { "value": "London" } ] }, { "dimensionValues": [ { "value": "Japan" }, { "value": "Osaka" } ] }] }, { "dimensionHeaders": [{ "dimensionValues": [{ "value": "session_start" }] }, { "dimensionValues": [{ "value": "scroll" }] }] }]',
    ),
  'propertyQuota?': PropertyQuotaSchema.describe(
    "This Analytics Property's quota state including this request.",
  ),
  'rows?': type(RowSchema)
    .array()
    .describe('Rows of dimension value combinations and metric values in the report.'),
}).describe('The response pivot report table corresponding to a pivot request.')

export type RunPivotReportResponse = typeof RunPivotReportResponseSchema.infer

export const BatchRunPivotReportsResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunPivotReports". Useful to distinguish between response types in JSON.',
  ),
  'pivotReports?': type(RunPivotReportResponseSchema)
    .array()
    .describe('Individual responses. Each response has a separate pivot report request.'),
}).describe('The batch response containing multiple pivot reports.')

export type BatchRunPivotReportsResponse = typeof BatchRunPivotReportsResponseSchema.infer

export const RunReportRequestSchema = type({
  'cohortSpec?': CohortSpecSchema.describe(
    "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
  ),
  'currencyCode?': type('string').describe(
    'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
  ),
  'dateRanges?': type(DateRangeSchema)
    .array()
    .describe(
      'Date ranges of data to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the event data for the overlapping days is included in the response rows for both date ranges. In a cohort request, this `dateRanges` must be unspecified.',
    ),
  'dimensionFilter?': FilterExpressionSchema.describe(
    'Dimension filters let you ask for only specific dimension values in the report. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
  ),
  'dimensions?': type(DimensionSchema).array().describe('The dimensions requested and displayed.'),
  'keepEmptyRows?': type('boolean').describe(
    'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
  ),
  'limit?': type('string').describe(
    "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
  ),
  'metricAggregations?': type(
    "'METRIC_AGGREGATION_UNSPECIFIED' | 'TOTAL' | 'MINIMUM' | 'MAXIMUM' | 'COUNT'",
  )
    .array()
    .describe(
      'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
    ),
  'metricFilter?': FilterExpressionSchema.describe(
    "The filter clause of metrics. Applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
  ),
  'metrics?': type(MetricSchema).array().describe('The metrics requested and displayed.'),
  'offset?': type('string').describe(
    'The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
  ),
  'orderBys?': type(OrderBySchema)
    .array()
    .describe('Specifies how rows are ordered in the response.'),
  'property?': type('string').describe(
    'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
  ),
  'returnPropertyQuota?': type('boolean').describe(
    "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
  ),
}).describe('The request to generate a report.')

export type RunReportRequest = typeof RunReportRequestSchema.infer

export const BatchRunReportsRequestSchema = type({
  'requests?': type(RunReportRequestSchema)
    .array()
    .describe(
      'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
    ),
}).describe('The batch request containing multiple report requests.')

export type BatchRunReportsRequest = typeof BatchRunReportsRequestSchema.infer

export const RunReportResponseSchema = type({
  'dimensionHeaders?': type(DimensionHeaderSchema)
    .array()
    .describe(
      'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runReport". Useful to distinguish between response types in JSON.',
  ),
  'maximums?': type(RowSchema).array().describe('If requested, the maximum values of metrics.'),
  'metadata?': ResponseMetaDataSchema.describe('Metadata for the report.'),
  'metricHeaders?': type(MetricHeaderSchema)
    .array()
    .describe(
      'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    ),
  'minimums?': type(RowSchema).array().describe('If requested, the minimum values of metrics.'),
  'propertyQuota?': PropertyQuotaSchema.describe(
    "This Analytics Property's quota state including this request.",
  ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
  ),
  'rows?': type(RowSchema)
    .array()
    .describe('Rows of dimension value combinations and metric values in the report.'),
  'totals?': type(RowSchema).array().describe('If requested, the totaled values of metrics.'),
}).describe('The response report table corresponding to a request.')

export type RunReportResponse = typeof RunReportResponseSchema.infer

export const BatchRunReportsResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunReports". Useful to distinguish between response types in JSON.',
  ),
  'reports?': type(RunReportResponseSchema)
    .array()
    .describe('Individual responses. Each response has a separate report request.'),
}).describe('The batch response containing multiple reports.')

export type BatchRunReportsResponse = typeof BatchRunReportsResponseSchema.infer

export const CheckCompatibilityRequestSchema = type({
  'compatibilityFilter?': type(
    "'COMPATIBILITY_UNSPECIFIED' | 'COMPATIBLE' | 'INCOMPATIBLE'",
  ).describe(
    'Filters the dimensions and metrics in the response to just this compatibility. Commonly used as `”compatibilityFilter”: “COMPATIBLE”` to only return compatible dimensions & metrics.',
  ),
  'dimensionFilter?': FilterExpressionSchema.describe(
    'The filter clause of dimensions. `dimensionFilter` should be the same value as in your `runReport` request.',
  ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'The dimensions in this report. `dimensions` should be the same value as in your `runReport` request.',
    ),
  'metricFilter?': FilterExpressionSchema.describe(
    'The filter clause of metrics. `metricFilter` should be the same value as in your `runReport` request',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'The metrics in this report. `metrics` should be the same value as in your `runReport` request.',
    ),
}).describe(
  "The request for compatibility information for a report's dimensions and metrics. Check compatibility provides a preview of the compatibility of a report; fields shared with the `runReport` request should be the same values as in your `runReport` request.",
)

export type CheckCompatibilityRequest = typeof CheckCompatibilityRequestSchema.infer

export const DimensionMetadataSchema = type({
  'apiName?': type('string').describe(
    "This dimension's name. Useable in [Dimension](#Dimension)'s `name`. For example, `eventName`.",
  ),
  'category?': type('string').describe(
    'The display name of the category that this dimension belongs to. Similar dimensions and metrics are categorized together.',
  ),
  'customDefinition?': type('boolean').describe(
    'True if the dimension is custom to this property. This includes user, event, & item scoped custom dimensions; to learn more about custom dimensions, see https://support.google.com/analytics/answer/14240153. This also include custom channel groups; to learn more about custom channel groups, see https://support.google.com/analytics/answer/13051316.',
  ),
  'deprecatedApiNames?': type('string[]').describe(
    'Still usable but deprecated names for this dimension. If populated, this dimension is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the dimension will be available only by `apiName`.',
  ),
  'description?': type('string').describe(
    'Description of how this dimension is used and calculated.',
  ),
  'uiName?': type('string').describe(
    "This dimension's name within the Google Analytics user interface. For example, `Event name`.",
  ),
}).describe('Explains a dimension.')

export type DimensionMetadata = typeof DimensionMetadataSchema.infer

export const DimensionCompatibilitySchema = type({
  'compatibility?': type("'COMPATIBILITY_UNSPECIFIED' | 'COMPATIBLE' | 'INCOMPATIBLE'").describe(
    'The compatibility of this dimension. If the compatibility is COMPATIBLE, this dimension can be successfully added to the report.',
  ),
  'dimensionMetadata?': DimensionMetadataSchema.describe(
    'The dimension metadata contains the API name for this compatibility information. The dimension metadata also contains other helpful information like the UI name and description.',
  ),
}).describe('The compatibility for a single dimension.')

export type DimensionCompatibility = typeof DimensionCompatibilitySchema.infer

export const MetricMetadataSchema = type({
  'apiName?': type('string').describe(
    "A metric name. Useable in [Metric](#Metric)'s `name`. For example, `eventCount`.",
  ),
  'blockedReasons?': type("'BLOCKED_REASON_UNSPECIFIED' | 'NO_REVENUE_METRICS' | 'NO_COST_METRICS'")
    .array()
    .describe(
      'If reasons are specified, your access is blocked to this metric for this property. API requests from you to this property for this metric will succeed; however, the report will contain only zeros for this metric. API requests with metric filters on blocked metrics will fail. If reasons are empty, you have access to this metric. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
    ),
  'category?': type('string').describe(
    'The display name of the category that this metrics belongs to. Similar dimensions and metrics are categorized together.',
  ),
  'customDefinition?': type('boolean').describe(
    'True if the metric is a custom metric for this property.',
  ),
  'deprecatedApiNames?': type('string[]').describe(
    'Still usable but deprecated names for this metric. If populated, this metric is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the metric will be available only by `apiName`.',
  ),
  'description?': type('string').describe('Description of how this metric is used and calculated.'),
  'expression?': type('string').describe(
    "The mathematical expression for this derived metric. Can be used in [Metric](#Metric)'s `expression` field for equivalent reports. Most metrics are not expressions, and for non-expressions, this field is empty.",
  ),
  'type?': type(
    "'METRIC_TYPE_UNSPECIFIED' | 'TYPE_INTEGER' | 'TYPE_FLOAT' | 'TYPE_SECONDS' | 'TYPE_MILLISECONDS' | 'TYPE_MINUTES' | 'TYPE_HOURS' | 'TYPE_STANDARD' | 'TYPE_CURRENCY' | 'TYPE_FEET' | 'TYPE_MILES' | 'TYPE_METERS' | 'TYPE_KILOMETERS'",
  ).describe('The type of this metric.'),
  'uiName?': type('string').describe(
    "This metric's name within the Google Analytics user interface. For example, `Event count`.",
  ),
}).describe('Explains a metric.')

export type MetricMetadata = typeof MetricMetadataSchema.infer

export const MetricCompatibilitySchema = type({
  'compatibility?': type("'COMPATIBILITY_UNSPECIFIED' | 'COMPATIBLE' | 'INCOMPATIBLE'").describe(
    'The compatibility of this metric. If the compatibility is COMPATIBLE, this metric can be successfully added to the report.',
  ),
  'metricMetadata?': MetricMetadataSchema.describe(
    'The metric metadata contains the API name for this compatibility information. The metric metadata also contains other helpful information like the UI name and description.',
  ),
}).describe('The compatibility for a single metric.')

export type MetricCompatibility = typeof MetricCompatibilitySchema.infer

export const CheckCompatibilityResponseSchema = type({
  'dimensionCompatibilities?': type(DimensionCompatibilitySchema)
    .array()
    .describe('The compatibility of each dimension.'),
  'metricCompatibilities?': type(MetricCompatibilitySchema)
    .array()
    .describe('The compatibility of each metric.'),
}).describe('The compatibility response with the compatibility of each dimension & metric.')

export type CheckCompatibilityResponse = typeof CheckCompatibilityResponseSchema.infer

export const ListAudienceExportsResponseSchema = type({
  'audienceExports?': type(AudienceExportSchema)
    .array()
    .describe('Each audience export for a property.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('A list of all audience exports for a property.')

export type ListAudienceExportsResponse = typeof ListAudienceExportsResponseSchema.infer

export const MetadataSchema = type({
  'dimensions?': type(DimensionMetadataSchema).array().describe('The dimension descriptions.'),
  'metrics?': type(MetricMetadataSchema).array().describe('The metric descriptions.'),
  'name?': type('string').describe('Resource name of this metadata.'),
}).describe('The dimensions, metrics and comparisons currently accepted in reporting methods.')

export type Metadata = typeof MetadataSchema.infer

export const MinuteRangeSchema = type({
  'endMinutesAgo?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The inclusive end minute for the query as a number of minutes before now. Cannot be before `startMinutesAgo`. For example, `"endMinutesAgo": 15` specifies the report should include event data from prior to 15 minutes ago. If unspecified, `endMinutesAgo` is defaulted to 0. Standard Analytics properties can request any minute in the last 30 minutes of event data (`endMinutesAgo <= 29`), and 360 Analytics properties can request any minute in the last 60 minutes of event data (`endMinutesAgo <= 59`).',
  ),
  'name?': type('string').describe(
    'Assigns a name to this minute range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, minute ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
  ),
  'startMinutesAgo?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The inclusive start minute for the query as a number of minutes before now. For example, `"startMinutesAgo": 29` specifies the report should include event data from 29 minutes ago and after. Cannot be after `endMinutesAgo`. If unspecified, `startMinutesAgo` is defaulted to 29. Standard Analytics properties can request up to the last 30 minutes of event data (`startMinutesAgo <= 29`), and 360 Analytics properties can request up to the last 60 minutes of event data (`startMinutesAgo <= 59`).',
  ),
}).describe(
  'A contiguous set of minutes: `startMinutesAgo`, `startMinutesAgo + 1`, ..., `endMinutesAgo`. Requests are allowed up to 2 minute ranges.',
)

export type MinuteRange = typeof MinuteRangeSchema.infer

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
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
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
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const QueryAudienceExportRequestSchema = type({
  'limit?': type('string').describe(
    "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
  ),
  'offset?': type('string').describe(
    'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
  ),
}).describe('A request to list users in an audience export.')

export type QueryAudienceExportRequest = typeof QueryAudienceExportRequestSchema.infer

export const V1betaAudienceDimensionValueSchema = type({
  'value?': type('string').describe('Value as a string if the dimension type is a string.'),
}).describe('The value of a dimension.')

export type V1betaAudienceDimensionValue = typeof V1betaAudienceDimensionValueSchema.infer

export const V1betaAudienceRowSchema = type({
  'dimensionValues?': type(V1betaAudienceDimensionValueSchema)
    .array()
    .describe(
      'Each dimension value attribute for an audience user. One dimension value will be added for each dimension column requested.',
    ),
}).describe('Dimension value attributes for the audience user row.')

export type V1betaAudienceRow = typeof V1betaAudienceRowSchema.infer

export const QueryAudienceExportResponseSchema = type({
  'audienceExport?': AudienceExportSchema.describe(
    'Configuration data about AudienceExport being queried. Returned to help interpret the audience rows in this response. For example, the dimensions in this AudienceExport correspond to the columns in the AudienceRows.',
  ),
  'audienceRows?': type(V1betaAudienceRowSchema)
    .array()
    .describe(
      "Rows for each user in an audience export. The number of rows in this response will be less than or equal to request's page size.",
    ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows in the AudienceExport result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
  ),
}).describe('A list of users in an audience export.')

export type QueryAudienceExportResponse = typeof QueryAudienceExportResponseSchema.infer

export const RunRealtimeReportRequestSchema = type({
  'dimensionFilter?': FilterExpressionSchema.describe(
    'The filter clause of dimensions. Metrics cannot be used in this filter.',
  ),
  'dimensions?': type(DimensionSchema).array().describe('The dimensions requested and displayed.'),
  'limit?': type('string').describe(
    "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value.",
  ),
  'metricAggregations?': type(
    "'METRIC_AGGREGATION_UNSPECIFIED' | 'TOTAL' | 'MINIMUM' | 'MAXIMUM' | 'COUNT'",
  )
    .array()
    .describe(
      'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
    ),
  'metricFilter?': FilterExpressionSchema.describe(
    'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Dimensions cannot be used in this filter.',
  ),
  'metrics?': type(MetricSchema).array().describe('The metrics requested and displayed.'),
  'minuteRanges?': type(MinuteRangeSchema)
    .array()
    .describe(
      'The minute ranges of event data to read. If unspecified, one minute range for the last 30 minutes will be used. If multiple minute ranges are requested, each response row will contain a zero based minute range index. If two minute ranges overlap, the event data for the overlapping minutes is included in the response rows for both minute ranges.',
    ),
  'orderBys?': type(OrderBySchema)
    .array()
    .describe('Specifies how rows are ordered in the response.'),
  'returnPropertyQuota?': type('boolean').describe(
    "Toggles whether to return the current state of this Analytics Property's Realtime quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
  ),
}).describe('The request to generate a realtime report.')

export type RunRealtimeReportRequest = typeof RunRealtimeReportRequestSchema.infer

export const RunRealtimeReportResponseSchema = type({
  'dimensionHeaders?': type(DimensionHeaderSchema)
    .array()
    .describe(
      'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runRealtimeReport". Useful to distinguish between response types in JSON.',
  ),
  'maximums?': type(RowSchema).array().describe('If requested, the maximum values of metrics.'),
  'metricHeaders?': type(MetricHeaderSchema)
    .array()
    .describe(
      'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    ),
  'minimums?': type(RowSchema).array().describe('If requested, the minimum values of metrics.'),
  'propertyQuota?': PropertyQuotaSchema.describe(
    "This Analytics Property's Realtime quota state including this request.",
  ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response and the `limit` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows.',
  ),
  'rows?': type(RowSchema)
    .array()
    .describe('Rows of dimension value combinations and metric values in the report.'),
  'totals?': type(RowSchema).array().describe('If requested, the totaled values of metrics.'),
}).describe('The response realtime report table corresponding to a request.')

export type RunRealtimeReportResponse = typeof RunRealtimeReportResponseSchema.infer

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
  response: { '~standard': AudienceExportSchema['~standard'] },
})

export const postV1betaNameQueryHandler = defineHandler({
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
  json: { '~standard': QueryAudienceExportRequestSchema['~standard'] },
  response: { '~standard': QueryAudienceExportResponseSchema['~standard'] },
})

export const getV1betaParentAudienceExportsHandler = defineHandler({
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
  response: { '~standard': ListAudienceExportsResponseSchema['~standard'] },
})

export const postV1betaParentAudienceExportsHandler = defineHandler({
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
  json: { '~standard': AudienceExportSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1betaPropertyBatchRunPivotReportsHandler = defineHandler({
  param: { '~standard': type({ property: 'string' })['~standard'] },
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
  json: { '~standard': BatchRunPivotReportsRequestSchema['~standard'] },
  response: { '~standard': BatchRunPivotReportsResponseSchema['~standard'] },
})

export const postV1betaPropertyBatchRunReportsHandler = defineHandler({
  param: { '~standard': type({ property: 'string' })['~standard'] },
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
  json: { '~standard': BatchRunReportsRequestSchema['~standard'] },
  response: { '~standard': BatchRunReportsResponseSchema['~standard'] },
})

export const postV1betaPropertyCheckCompatibilityHandler = defineHandler({
  param: { '~standard': type({ property: 'string' })['~standard'] },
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
  json: { '~standard': CheckCompatibilityRequestSchema['~standard'] },
  response: { '~standard': CheckCompatibilityResponseSchema['~standard'] },
})

export const postV1betaPropertyRunPivotReportHandler = defineHandler({
  param: { '~standard': type({ property: 'string' })['~standard'] },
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
  json: { '~standard': RunPivotReportRequestSchema['~standard'] },
  response: { '~standard': RunPivotReportResponseSchema['~standard'] },
})

export const postV1betaPropertyRunRealtimeReportHandler = defineHandler({
  param: { '~standard': type({ property: 'string' })['~standard'] },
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
  json: { '~standard': RunRealtimeReportRequestSchema['~standard'] },
  response: { '~standard': RunRealtimeReportResponseSchema['~standard'] },
})

export const postV1betaPropertyRunReportHandler = defineHandler({
  param: { '~standard': type({ property: 'string' })['~standard'] },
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
  json: { '~standard': RunReportRequestSchema['~standard'] },
  response: { '~standard': RunReportResponseSchema['~standard'] },
})
