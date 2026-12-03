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

export const ActiveMetricRestrictionSchema = Type.Object(
  {
    metricName: Type.Optional(Type.String({ description: 'The name of the restricted metric.' })),
    restrictedMetricTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('RESTRICTED_METRIC_TYPE_UNSPECIFIED'),
          Type.Literal('COST_DATA'),
          Type.Literal('REVENUE_DATA'),
        ]),
        { description: "The reason for this metric's restriction." },
      ),
    ),
  },
  {
    ref: 'ActiveMetricRestriction',
    description: 'A metric actively restricted in creating the report.',
  },
)

export type ActiveMetricRestriction = Static<typeof ActiveMetricRestrictionSchema>

export const V1betaAudienceDimensionSchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({
        description:
          'Optional. The API name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-api-schema#dimensions) for the list of dimension names.',
      }),
    ),
  },
  {
    ref: 'V1betaAudienceDimension',
    description:
      'An audience dimension is a user attribute. Specific user attributed are requested and then later returned in the `QueryAudienceExportResponse`.',
  },
)

export type V1betaAudienceDimension = Static<typeof V1betaAudienceDimensionSchema>

export const AudienceExportSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({
        description:
          'Required. The audience resource name. This resource name identifies the audience being listed and is shared between the Analytics Data & Admin APIs. Format: `properties/{property}/audiences/{audience}`',
      }),
    ),
    audienceDisplayName: Type.Optional(
      Type.String({
        description:
          'Output only. The descriptive display name for this audience. For example, "Purchasers".',
        readOnly: true,
      }),
    ),
    beginCreatingTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when CreateAudienceExport was called and the AudienceExport began the `CREATING` state.',
        readOnly: true,
      }),
    ),
    creationQuotaTokensCharged: Type.Optional(
      Type.Integer({
        description:
          'Output only. The total quota tokens charged during creation of the AudienceExport. Because this token count is based on activity from the `CREATING` state, this tokens charged will be fixed once an AudienceExport enters the `ACTIVE` or `FAILED` states.',
        readOnly: true,
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(V1betaAudienceDimensionSchema, {
        description: 'Required. The dimensions requested and displayed in the query response.',
      }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Error message is populated when an audience export fails during creation. A common reason for such a failure is quota exhaustion.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Identifier. The audience export resource name assigned during creation. This resource name identifies this `AudienceExport`. Format: `properties/{property}/audienceExports/{audience_export}`',
        readOnly: true,
      }),
    ),
    percentageCompleted: Type.Optional(
      Type.Number({
        description:
          'Output only. The percentage completed for this audience export ranging between 0 to 100.',
        readOnly: true,
      }),
    ),
    rowCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The total number of rows in the AudienceExport result.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The current state for this AudienceExport.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'AudienceExport',
    description:
      "An audience export is a list of users in an audience at the time of the list's creation. One audience may have multiple audience exports created for different days.",
  },
)

export type AudienceExport = Static<typeof AudienceExportSchema>

export const AudienceListMetadataSchema = Type.Object(
  {},
  { ref: 'AudienceListMetadata', description: 'This metadata is currently blank.' },
)

export type AudienceListMetadata = Static<typeof AudienceListMetadataSchema>

export const CohortReportSettingsSchema = Type.Object(
  {
    accumulate: Type.Optional(
      Type.Boolean({
        description:
          'If true, accumulates the result from first touch day to the end day. Not supported in `RunReportRequest`.',
      }),
    ),
  },
  { ref: 'CohortReportSettings', description: 'Optional settings of a cohort report.' },
)

export type CohortReportSettings = Static<typeof CohortReportSettingsSchema>

export const DateRangeSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.String({
        description:
          "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `start_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Assigns a name to this date range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `end_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
      }),
    ),
  },
  {
    ref: 'DateRange',
    description:
      'A contiguous set of days: `startDate`, `startDate + 1`, ..., `endDate`. Requests are allowed up to 4 date ranges.',
  },
)

export type DateRange = Static<typeof DateRangeSchema>

export const CohortSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    dimension: Type.Optional(
      Type.String({
        description: 'Dimension used by the cohort. Required and only supports `firstSessionDate`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Assigns a name to this cohort. The dimension `cohort` is valued to this name in a report response. If set, cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named by their zero based index `cohort_0`, `cohort_1`, etc.',
      }),
    ),
  },
  {
    ref: 'Cohort',
    description:
      'Defines a cohort selection criteria. A cohort is a group of users who share a common characteristic. For example, users with the same `firstSessionDate` belong to the same cohort.',
  },
)

export type Cohort = Static<typeof CohortSchema>

export const CohortsRangeSchema = Type.Object(
  {
    endOffset: Type.Optional(
      Type.Integer({
        description:
          'Required. `endOffset` specifies the end date of the extended reporting date range for a cohort report. `endOffset` can be any positive integer but is commonly set to 5 to 10 so that reports contain data on the cohort for the next several granularity time periods. If `granularity` is `DAILY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset` days. If `granularity` is `WEEKLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 7` days. If `granularity` is `MONTHLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 30` days.',
      }),
    ),
    granularity: Type.Optional(
      Type.Union(
        [
          Type.Literal('GRANULARITY_UNSPECIFIED'),
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
        ],
        {
          description:
            'Required. The granularity used to interpret the `startOffset` and `endOffset` for the extended reporting date range for a cohort report.',
        },
      ),
    ),
    startOffset: Type.Optional(
      Type.Integer({
        description:
          '`startOffset` specifies the start date of the extended reporting date range for a cohort report. `startOffset` is commonly set to 0 so that reports contain data from the acquisition of the cohort forward. If `granularity` is `DAILY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset` days. If `granularity` is `WEEKLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 7` days. If `granularity` is `MONTHLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 30` days.',
      }),
    ),
  },
  {
    ref: 'CohortsRange',
    description:
      'Configures the extended reporting date range for a cohort report. Specifies an offset duration to follow the cohorts over.',
  },
)

export type CohortsRange = Static<typeof CohortsRangeSchema>

export const CohortSpecSchema = Type.Object(
  {
    cohortReportSettings: Type.Optional(CohortReportSettingsSchema),
    cohorts: Type.Optional(
      Type.Array(CohortSchema, {
        description:
          'Defines the selection criteria to group users into cohorts. Most cohort reports define only a single cohort. If multiple cohorts are specified, each cohort can be recognized in the report by their name.',
      }),
    ),
    cohortsRange: Type.Optional(CohortsRangeSchema),
  },
  {
    ref: 'CohortSpec',
    description:
      'The specification of cohorts for a cohort report. Cohort reports create a time series of user retention for the cohort. For example, you could select the cohort of users that were acquired in the first week of September and follow that cohort for the next six weeks. Selecting the users acquired in the first week of September cohort is specified in the `cohort` object. Following that cohort for the next six weeks is specified in the `cohortsRange` object. For examples, see [Cohort Report Examples](https://developers.google.com/analytics/devguides/reporting/data/v1/advanced#cohort_report_examples). The report response could show a weekly time series where say your app has retained 60% of this cohort after three weeks and 25% of this cohort after six weeks. These two percentages can be calculated by the metric `cohortActiveUsers/cohortTotalUsers` and will be separate rows in the report.',
  },
)

export type CohortSpec = Static<typeof CohortSpecSchema>

export const NumericValueSchema = Type.Object(
  {
    doubleValue: Type.Optional(Type.Number({ description: 'Double value' })),
    int64Value: Type.Optional(Type.String({ description: 'Integer value' })),
  },
  { ref: 'NumericValue', description: 'To represent a number.' },
)

export type NumericValue = Static<typeof NumericValueSchema>

export const BetweenFilterSchema = Type.Object(
  { fromValue: Type.Optional(NumericValueSchema), toValue: Type.Optional(NumericValueSchema) },
  {
    ref: 'BetweenFilter',
    description: 'To express that the result needs to be between two numbers (inclusive).',
  },
)

export type BetweenFilter = Static<typeof BetweenFilterSchema>

export const InListFilterSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({ description: 'If true, the string value is case sensitive.' }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of string values. Must be non-empty.' }),
    ),
  },
  { ref: 'InListFilter', description: 'The result needs to be in a list of string values.' },
)

export type InListFilter = Static<typeof InListFilterSchema>

export const NumericFilterSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_UNSPECIFIED'),
          Type.Literal('EQUAL'),
          Type.Literal('LESS_THAN'),
          Type.Literal('LESS_THAN_OR_EQUAL'),
          Type.Literal('GREATER_THAN'),
          Type.Literal('GREATER_THAN_OR_EQUAL'),
        ],
        { description: 'The operation type for this filter.' },
      ),
    ),
    value: Type.Optional(NumericValueSchema),
  },
  { ref: 'NumericFilter', description: 'Filters for numeric or date values.' },
)

export type NumericFilter = Static<typeof NumericFilterSchema>

export const StringFilterSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({ description: 'If true, the string value is case sensitive.' }),
    ),
    matchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MATCH_TYPE_UNSPECIFIED'),
          Type.Literal('EXACT'),
          Type.Literal('BEGINS_WITH'),
          Type.Literal('ENDS_WITH'),
          Type.Literal('CONTAINS'),
          Type.Literal('FULL_REGEXP'),
          Type.Literal('PARTIAL_REGEXP'),
        ],
        { description: 'The match type for this filter.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The string value used for the matching.' })),
  },
  { ref: 'StringFilter', description: 'The filter for string' },
)

export type StringFilter = Static<typeof StringFilterSchema>

export const FilterSchema = Type.Object(
  {
    betweenFilter: Type.Optional(BetweenFilterSchema),
    fieldName: Type.Optional(
      Type.String({
        description:
          "The dimension name or metric name. In most methods, dimensions & metrics can be used for the first time in this field. However in a RunPivotReportRequest, this field must be additionally specified by name in the RunPivotReportRequest's dimensions or metrics.",
      }),
    ),
    inListFilter: Type.Optional(InListFilterSchema),
    numericFilter: Type.Optional(NumericFilterSchema),
    stringFilter: Type.Optional(StringFilterSchema),
  },
  { ref: 'Filter', description: 'An expression to filter dimension or metric values.' },
)

export type Filter = Static<typeof FilterSchema>

export const FilterExpressionSchema = Type.Cyclic(
  {
    FilterExpressionListSchema: Type.Object(
      {
        expressions: Type.Optional(
          Type.Array(Type.Ref('FilterExpressionSchema'), {
            description: 'A list of filter expressions.',
          }),
        ),
      },
      { description: 'A list of filter expressions.' },
    ),
    FilterExpressionSchema: Type.Object(
      {
        andGroup: Type.Optional(
          Type.Ref('FilterExpressionListSchema', {
            description: 'The FilterExpressions in and_group have an AND relationship.',
          }),
        ),
        filter: Type.Optional(FilterSchema),
        notExpression: Type.Optional(
          Type.Ref('FilterExpressionSchema', {
            description: 'The FilterExpression is NOT of not_expression.',
          }),
        ),
        orGroup: Type.Optional(
          Type.Ref('FilterExpressionListSchema', {
            description: 'The FilterExpressions in or_group have an OR relationship.',
          }),
        ),
      },
      {
        description:
          'To express dimension or metric filters. The fields in the same FilterExpression need to be either all dimensions or all metrics.',
      },
    ),
  },
  'FilterExpressionSchema',
  { ref: 'FilterExpression' },
)

export type FilterExpression = Static<typeof FilterExpressionSchema>

export const FilterExpressionListSchema = Type.Cyclic(
  {
    FilterExpressionSchema: Type.Object(
      {
        andGroup: Type.Optional(
          Type.Ref('FilterExpressionListSchema', {
            description: 'The FilterExpressions in and_group have an AND relationship.',
          }),
        ),
        filter: Type.Optional(FilterSchema),
        notExpression: Type.Optional(
          Type.Ref('FilterExpressionSchema', {
            description: 'The FilterExpression is NOT of not_expression.',
          }),
        ),
        orGroup: Type.Optional(
          Type.Ref('FilterExpressionListSchema', {
            description: 'The FilterExpressions in or_group have an OR relationship.',
          }),
        ),
      },
      {
        description:
          'To express dimension or metric filters. The fields in the same FilterExpression need to be either all dimensions or all metrics.',
      },
    ),
    FilterExpressionListSchema: Type.Object(
      {
        expressions: Type.Optional(
          Type.Array(Type.Ref('FilterExpressionSchema'), {
            description: 'A list of filter expressions.',
          }),
        ),
      },
      { description: 'A list of filter expressions.' },
    ),
  },
  'FilterExpressionListSchema',
  { ref: 'FilterExpressionList' },
)

export type FilterExpressionList = Static<typeof FilterExpressionListSchema>

export const ConcatenateExpressionSchema = Type.Object(
  {
    delimiter: Type.Optional(
      Type.String({
        description:
          'The delimiter placed between dimension names. Delimiters are often single characters such as "|" or "," but can be longer strings. If a dimension value contains the delimiter, both will be present in response with no distinction. For example if dimension 1 value = "US,FR", dimension 2 value = "JP", and delimiter = ",", then the response will contain "US,FR,JP".',
      }),
    ),
    dimensionNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Names of dimensions. The names must refer back to names in the dimensions field of the request.',
      }),
    ),
  },
  {
    ref: 'ConcatenateExpression',
    description: 'Used to combine dimension values to a single dimension.',
  },
)

export type ConcatenateExpression = Static<typeof ConcatenateExpressionSchema>

export const CaseExpressionSchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({
        description:
          'Name of a dimension. The name must refer back to a name in dimensions field of the request.',
      }),
    ),
  },
  { ref: 'CaseExpression', description: 'Used to convert a dimension value to a single case.' },
)

export type CaseExpression = Static<typeof CaseExpressionSchema>

export const DimensionExpressionSchema = Type.Object(
  {
    concatenate: Type.Optional(ConcatenateExpressionSchema),
    lowerCase: Type.Optional(CaseExpressionSchema),
    upperCase: Type.Optional(CaseExpressionSchema),
  },
  {
    ref: 'DimensionExpression',
    description:
      'Used to express a dimension which is the result of a formula of multiple dimensions. Example usages: 1) lower_case(dimension) 2) concatenate(dimension1, symbol, dimension2).',
  },
)

export type DimensionExpression = Static<typeof DimensionExpressionSchema>

export const DimensionSchema = Type.Object(
  {
    dimensionExpression: Type.Optional(DimensionExpressionSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) for the list of dimension names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#dimensions) for the list of dimension names supported by the `runRealtimeReport` method. See [Funnel Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#dimensions) for the list of dimension names supported by the `runFunnelReport` method. If `dimensionExpression` is specified, `name` can be any string that you would like within the allowed character set. For example if a `dimensionExpression` concatenates `country` and `city`, you could call that dimension `countryAndCity`. Dimension names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Dimensions are referenced by `name` in `dimensionFilter`, `orderBys`, `dimensionExpression`, and `pivots`.',
      }),
    ),
  },
  {
    ref: 'Dimension',
    description:
      'Dimensions are attributes of your data. For example, the dimension city indicates the city from which an event originates. Dimension values in report responses are strings; for example, the city could be "Paris" or "New York". Requests are allowed up to 9 dimensions.',
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const MetricSchema = Type.Object(
  {
    expression: Type.Optional(
      Type.String({
        description:
          'A mathematical expression for derived metrics. For example, the metric Event count per user is `eventCount/totalUsers`.',
      }),
    ),
    invisible: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if a metric is invisible in the report response. If a metric is invisible, the metric will not produce a column in the response, but can be used in `metricFilter`, `orderBys`, or a metric `expression`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the metric. See the [API Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) for the list of metric names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#metrics) for the list of metric names supported by the `runRealtimeReport` method. See [Funnel Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#metrics) for the list of metric names supported by the `runFunnelReport` method. If `expression` is specified, `name` can be any string that you would like within the allowed character set. For example if `expression` is `screenPageViews/sessions`, you could call that metric's name = `viewsPerSession`. Metric names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Metrics are referenced by `name` in `metricFilter`, `orderBys`, and metric `expression`.",
      }),
    ),
  },
  {
    ref: 'Metric',
    description:
      'The quantitative measurements of a report. For example, the metric `eventCount` is the total number of events. Requests are allowed up to 10 metrics.',
  },
)

export type Metric = Static<typeof MetricSchema>

export const DimensionOrderBySchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({ description: 'A dimension name in the request to order by.' }),
    ),
    orderType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORDER_TYPE_UNSPECIFIED'),
          Type.Literal('ALPHANUMERIC'),
          Type.Literal('CASE_INSENSITIVE_ALPHANUMERIC'),
          Type.Literal('NUMERIC'),
        ],
        { description: 'Controls the rule for dimension value ordering.' },
      ),
    ),
  },
  { ref: 'DimensionOrderBy', description: 'Sorts by dimension values.' },
)

export type DimensionOrderBy = Static<typeof DimensionOrderBySchema>

export const MetricOrderBySchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.String({ description: 'A metric name in the request to order by.' }),
    ),
  },
  { ref: 'MetricOrderBy', description: 'Sorts by metric values.' },
)

export type MetricOrderBy = Static<typeof MetricOrderBySchema>

export const PivotSelectionSchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({ description: 'Must be a dimension name from the request.' }),
    ),
    dimensionValue: Type.Optional(
      Type.String({ description: 'Order by only when the named dimension is this value.' }),
    ),
  },
  {
    ref: 'PivotSelection',
    description:
      'A pair of dimension names and values. Rows with this dimension pivot pair are ordered by the metric\'s value. For example if pivots = {{"browser", "Chrome"}} and metric_name = "Sessions", then the rows will be sorted based on Sessions in Chrome. ---------|----------|----------------|----------|---------------- | Chrome | Chrome | Safari | Safari ---------|----------|----------------|----------|---------------- Country | Sessions | Pages/Sessions | Sessions | Pages/Sessions ---------|----------|----------------|----------|---------------- US | 2 | 2 | 3 | 1 ---------|----------|----------------|----------|---------------- Canada | 3 | 1 | 4 | 1 ---------|----------|----------------|----------|----------------',
  },
)

export type PivotSelection = Static<typeof PivotSelectionSchema>

export const PivotOrderBySchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.String({
        description:
          'In the response to order by, order rows by this column. Must be a metric name from the request.',
      }),
    ),
    pivotSelections: Type.Optional(
      Type.Array(PivotSelectionSchema, {
        description:
          "Used to select a dimension name and value pivot. If multiple pivot selections are given, the sort occurs on rows where all pivot selection dimension name and value pairs match the row's dimension name and value pair.",
      }),
    ),
  },
  { ref: 'PivotOrderBy', description: 'Sorts by a pivot column group.' },
)

export type PivotOrderBy = Static<typeof PivotOrderBySchema>

export const OrderBySchema = Type.Object(
  {
    desc: Type.Optional(Type.Boolean({ description: 'If true, sorts by descending order.' })),
    dimension: Type.Optional(DimensionOrderBySchema),
    metric: Type.Optional(MetricOrderBySchema),
    pivot: Type.Optional(PivotOrderBySchema),
  },
  {
    ref: 'OrderBy',
    description:
      'Order bys define how rows will be sorted in the response. For example, ordering rows by descending event count is one ordering, and ordering rows by the event name string is a different ordering.',
  },
)

export type OrderBy = Static<typeof OrderBySchema>

export const PivotSchema = Type.Object(
  {
    fieldNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Dimension names for visible columns in the report response. Including "dateRange" produces a date range column; for each row in the response, dimension values in the date range column will indicate the corresponding date range from the request.',
      }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          'The number of unique combinations of dimension values to return in this pivot. The `limit` parameter is required. A `limit` of 10,000 is common for single pivot requests. The product of the `limit` for each `pivot` in a `RunPivotReportRequest` must not exceed 250,000. For example, a two pivot request with `limit: 1000` in each pivot will fail because the product is `1,000,000`.',
      }),
    ),
    metricAggregations: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('METRIC_AGGREGATION_UNSPECIFIED'),
          Type.Literal('TOTAL'),
          Type.Literal('MINIMUM'),
          Type.Literal('MAXIMUM'),
          Type.Literal('COUNT'),
        ]),
        {
          description:
            'Aggregate the metrics by dimensions in this pivot using the specified metric_aggregations.',
        },
      ),
    ),
    offset: Type.Optional(
      Type.String({
        description: 'The row count of the start row. The first row is counted as row 0.',
      }),
    ),
    orderBys: Type.Optional(
      Type.Array(OrderBySchema, {
        description:
          'Specifies how dimensions are ordered in the pivot. In the first Pivot, the OrderBys determine Row and PivotDimensionHeader ordering; in subsequent Pivots, the OrderBys determine only PivotDimensionHeader ordering. Dimensions specified in these OrderBys must be a subset of Pivot.field_names.',
      }),
    ),
  },
  {
    ref: 'Pivot',
    description: 'Describes the visible dimension columns and rows in the report response.',
  },
)

export type Pivot = Static<typeof PivotSchema>

export const RunPivotReportRequestSchema = Type.Object(
  {
    cohortSpec: Type.Optional(CohortSpecSchema),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
      }),
    ),
    dateRanges: Type.Optional(
      Type.Array(DateRangeSchema, {
        description:
          'The date range to retrieve event data for the report. If multiple date ranges are specified, event data from each date range is used in the report. A special dimension with field name "dateRange" can be included in a Pivot\'s field names; if included, the report compares between date ranges. In a cohort request, this `dateRanges` must be unspecified.',
      }),
    ),
    dimensionFilter: Type.Optional(FilterExpressionSchema),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'The dimensions requested. All defined dimensions must be used by one of the following: dimension_expression, dimension_filter, pivots, order_bys.',
      }),
    ),
    keepEmptyRows: Type.Optional(
      Type.Boolean({
        description:
          'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
      }),
    ),
    metricFilter: Type.Optional(FilterExpressionSchema),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'The metrics requested, at least one metric needs to be specified. All defined metrics must be used by one of the following: metric_expression, metric_filter, order_bys.',
      }),
    ),
    pivots: Type.Optional(
      Type.Array(PivotSchema, {
        description:
          "Describes the visual format of the report's dimensions in columns or rows. The union of the fieldNames (dimension names) in all pivots must be a subset of dimension names defined in Dimensions. No two pivots can share a dimension. A dimension is only visible if it appears in a pivot.",
      }),
    ),
    property: Type.Optional(
      Type.String({
        description:
          'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
      }),
    ),
    returnPropertyQuota: Type.Optional(
      Type.Boolean({
        description:
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
      }),
    ),
  },
  { ref: 'RunPivotReportRequest', description: 'The request to generate a pivot report.' },
)

export type RunPivotReportRequest = Static<typeof RunPivotReportRequestSchema>

export const BatchRunPivotReportsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(RunPivotReportRequestSchema, {
        description:
          'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
      }),
    ),
  },
  {
    ref: 'BatchRunPivotReportsRequest',
    description: 'The batch request containing multiple pivot report requests.',
  },
)

export type BatchRunPivotReportsRequest = Static<typeof BatchRunPivotReportsRequestSchema>

export const DimensionValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'Value as a string if the dimension type is a string.' }),
    ),
  },
  { ref: 'DimensionValue', description: 'The value of a dimension.' },
)

export type DimensionValue = Static<typeof DimensionValueSchema>

export const MetricValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'Measurement value. See MetricHeader for type.' }),
    ),
  },
  { ref: 'MetricValue', description: 'The value of a metric.' },
)

export type MetricValue = Static<typeof MetricValueSchema>

export const RowSchema = Type.Object(
  {
    dimensionValues: Type.Optional(
      Type.Array(DimensionValueSchema, {
        description:
          'List of requested dimension values. In a PivotReport, dimension_values are only listed for dimensions included in a pivot.',
      }),
    ),
    metricValues: Type.Optional(
      Type.Array(MetricValueSchema, { description: 'List of requested visible metric values.' }),
    ),
  },
  {
    ref: 'Row',
    description:
      'Report data for each row. For example if RunReportRequest contains: ```none "dimensions": [ { "name": "eventName" }, { "name": "countryId" } ], "metrics": [ { "name": "eventCount" } ] ``` One row with \'in_app_purchase\' as the eventName, \'JP\' as the countryId, and 15 as the eventCount, would be: ```none "dimensionValues": [ { "value": "in_app_purchase" }, { "value": "JP" } ], "metricValues": [ { "value": "15" } ] ```',
  },
)

export type Row = Static<typeof RowSchema>

export const DimensionHeaderSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: "The dimension's name." })) },
  {
    ref: 'DimensionHeader',
    description:
      'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
  },
)

export type DimensionHeader = Static<typeof DimensionHeaderSchema>

export const SamplingMetadataSchema = Type.Object(
  {
    samplesReadCount: Type.Optional(
      Type.String({
        description:
          "The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report.",
      }),
    ),
    samplingSpaceSize: Type.Optional(
      Type.String({
        description:
          "The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`.",
      }),
    ),
  },
  {
    ref: 'SamplingMetadata',
    description:
      'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. Sampling is the practice of analyzing a subset of all data in order to uncover the meaningful information in the larger data set.',
  },
)

export type SamplingMetadata = Static<typeof SamplingMetadataSchema>

export const SchemaRestrictionResponseSchema = Type.Object(
  {
    activeMetricRestrictions: Type.Optional(
      Type.Array(ActiveMetricRestrictionSchema, {
        description:
          "All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.",
      }),
    ),
  },
  {
    ref: 'SchemaRestrictionResponse',
    description:
      'The schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
  },
)

export type SchemaRestrictionResponse = Static<typeof SchemaRestrictionResponseSchema>

export const ResponseMetaDataSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({
        description:
          'The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If currency_code was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property\'s current currency_code. Currency codes are string encodings of currency types from the ISO 4217 standard (https://en.wikipedia.org/wiki/ISO_4217); for example "USD", "EUR", "JPY". To learn more, see https://support.google.com/analytics/answer/9796179.',
      }),
    ),
    dataLossFromOtherRow: Type.Optional(
      Type.Boolean({
        description:
          'If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report. For example, the (other) row could be dropped from the report because the request contains a filter on sessionSource = google. This parameter will still be populated if data loss from other row was present in the input aggregate data used to generate this report. To learn more, see [About the (other) row and data sampling](https://support.google.com/analytics/answer/13208658#reports).',
      }),
    ),
    emptyReason: Type.Optional(
      Type.String({
        description: 'If empty reason is specified, the report is empty for this reason.',
      }),
    ),
    samplingMetadatas: Type.Optional(
      Type.Array(SamplingMetadataSchema, {
        description:
          'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.',
      }),
    ),
    schemaRestrictionResponse: Type.Optional(SchemaRestrictionResponseSchema),
    subjectToThresholding: Type.Optional(
      Type.Boolean({
        description:
          'If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'The property\'s current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
      }),
    ),
  },
  {
    ref: 'ResponseMetaData',
    description: "Response's metadata carrying additional information about the report content.",
  },
)

export type ResponseMetaData = Static<typeof ResponseMetaDataSchema>

export const MetricHeaderSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The metric's name." })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_INTEGER'),
          Type.Literal('TYPE_FLOAT'),
          Type.Literal('TYPE_SECONDS'),
          Type.Literal('TYPE_MILLISECONDS'),
          Type.Literal('TYPE_MINUTES'),
          Type.Literal('TYPE_HOURS'),
          Type.Literal('TYPE_STANDARD'),
          Type.Literal('TYPE_CURRENCY'),
          Type.Literal('TYPE_FEET'),
          Type.Literal('TYPE_MILES'),
          Type.Literal('TYPE_METERS'),
          Type.Literal('TYPE_KILOMETERS'),
        ],
        { description: "The metric's data type." },
      ),
    ),
  },
  {
    ref: 'MetricHeader',
    description:
      'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
  },
)

export type MetricHeader = Static<typeof MetricHeaderSchema>

export const PivotDimensionHeaderSchema = Type.Object(
  {
    dimensionValues: Type.Optional(
      Type.Array(DimensionValueSchema, {
        description: 'Values of multiple dimensions in a pivot.',
      }),
    ),
  },
  {
    ref: 'PivotDimensionHeader',
    description: 'Summarizes dimension values from a row for this pivot.',
  },
)

export type PivotDimensionHeader = Static<typeof PivotDimensionHeaderSchema>

export const PivotHeaderSchema = Type.Object(
  {
    pivotDimensionHeaders: Type.Optional(
      Type.Array(PivotDimensionHeaderSchema, {
        description:
          'The size is the same as the cardinality of the corresponding dimension combinations.',
      }),
    ),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          "The cardinality of the pivot. The total number of rows for this pivot's fields regardless of how the parameters `offset` and `limit` are specified in the request.",
      }),
    ),
  },
  { ref: 'PivotHeader', description: "Dimensions' values in a single pivot." },
)

export type PivotHeader = Static<typeof PivotHeaderSchema>

export const QuotaStatusSchema = Type.Object(
  {
    consumed: Type.Optional(Type.Integer({ description: 'Quota consumed by this request.' })),
    remaining: Type.Optional(Type.Integer({ description: 'Quota remaining after this request.' })),
  },
  { ref: 'QuotaStatus', description: 'Current state for a particular quota group.' },
)

export type QuotaStatus = Static<typeof QuotaStatusSchema>

export const PropertyQuotaSchema = Type.Object(
  {
    concurrentRequests: Type.Optional(QuotaStatusSchema),
    potentiallyThresholdedRequestsPerHour: Type.Optional(QuotaStatusSchema),
    serverErrorsPerProjectPerHour: Type.Optional(QuotaStatusSchema),
    tokensPerDay: Type.Optional(QuotaStatusSchema),
    tokensPerHour: Type.Optional(QuotaStatusSchema),
    tokensPerProjectPerHour: Type.Optional(QuotaStatusSchema),
  },
  {
    ref: 'PropertyQuota',
    description:
      'Current state of all quotas for this Analytics Property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
  },
)

export type PropertyQuota = Static<typeof PropertyQuotaSchema>

export const RunPivotReportResponseSchema = Type.Object(
  {
    aggregates: Type.Optional(
      Type.Array(RowSchema, {
        description:
          'Aggregation of metric values. Can be totals, minimums, or maximums. The returned aggregations are controlled by the metric_aggregations in the pivot. The type of aggregation returned in each row is shown by the dimension_values which are set to "RESERVED_".',
      }),
    ),
    dimensionHeaders: Type.Optional(
      Type.Array(DimensionHeaderSchema, {
        description:
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runPivotReport". Useful to distinguish between response types in JSON.',
      }),
    ),
    metadata: Type.Optional(ResponseMetaDataSchema),
    metricHeaders: Type.Optional(
      Type.Array(MetricHeaderSchema, {
        description:
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      }),
    ),
    pivotHeaders: Type.Optional(
      Type.Array(PivotHeaderSchema, {
        description:
          'Summarizes the columns and rows created by a pivot. Each pivot in the request produces one header in the response. If we have a request like this: "pivots": [{ "fieldNames": ["country", "city"] }, { "fieldNames": "eventName" }] We will have the following `pivotHeaders` in the response: "pivotHeaders" : [{ "dimensionHeaders": [{ "dimensionValues": [ { "value": "United Kingdom" }, { "value": "London" } ] }, { "dimensionValues": [ { "value": "Japan" }, { "value": "Osaka" } ] }] }, { "dimensionHeaders": [{ "dimensionValues": [{ "value": "session_start" }] }, { "dimensionValues": [{ "value": "scroll" }] }] }]',
      }),
    ),
    propertyQuota: Type.Optional(PropertyQuotaSchema),
    rows: Type.Optional(
      Type.Array(RowSchema, {
        description: 'Rows of dimension value combinations and metric values in the report.',
      }),
    ),
  },
  {
    ref: 'RunPivotReportResponse',
    description: 'The response pivot report table corresponding to a pivot request.',
  },
)

export type RunPivotReportResponse = Static<typeof RunPivotReportResponseSchema>

export const BatchRunPivotReportsResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunPivotReports". Useful to distinguish between response types in JSON.',
      }),
    ),
    pivotReports: Type.Optional(
      Type.Array(RunPivotReportResponseSchema, {
        description: 'Individual responses. Each response has a separate pivot report request.',
      }),
    ),
  },
  {
    ref: 'BatchRunPivotReportsResponse',
    description: 'The batch response containing multiple pivot reports.',
  },
)

export type BatchRunPivotReportsResponse = Static<typeof BatchRunPivotReportsResponseSchema>

export const RunReportRequestSchema = Type.Object(
  {
    cohortSpec: Type.Optional(CohortSpecSchema),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
      }),
    ),
    dateRanges: Type.Optional(
      Type.Array(DateRangeSchema, {
        description:
          'Date ranges of data to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the event data for the overlapping days is included in the response rows for both date ranges. In a cohort request, this `dateRanges` must be unspecified.',
      }),
    ),
    dimensionFilter: Type.Optional(FilterExpressionSchema),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, { description: 'The dimensions requested and displayed.' }),
    ),
    keepEmptyRows: Type.Optional(
      Type.Boolean({
        description:
          'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
      }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
      }),
    ),
    metricAggregations: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('METRIC_AGGREGATION_UNSPECIFIED'),
          Type.Literal('TOTAL'),
          Type.Literal('MINIMUM'),
          Type.Literal('MAXIMUM'),
          Type.Literal('COUNT'),
        ]),
        {
          description:
            'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
        },
      ),
    ),
    metricFilter: Type.Optional(FilterExpressionSchema),
    metrics: Type.Optional(
      Type.Array(MetricSchema, { description: 'The metrics requested and displayed.' }),
    ),
    offset: Type.Optional(
      Type.String({
        description:
          'The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
    orderBys: Type.Optional(
      Type.Array(OrderBySchema, { description: 'Specifies how rows are ordered in the response.' }),
    ),
    property: Type.Optional(
      Type.String({
        description:
          'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
      }),
    ),
    returnPropertyQuota: Type.Optional(
      Type.Boolean({
        description:
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
      }),
    ),
  },
  { ref: 'RunReportRequest', description: 'The request to generate a report.' },
)

export type RunReportRequest = Static<typeof RunReportRequestSchema>

export const BatchRunReportsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(RunReportRequestSchema, {
        description:
          'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
      }),
    ),
  },
  {
    ref: 'BatchRunReportsRequest',
    description: 'The batch request containing multiple report requests.',
  },
)

export type BatchRunReportsRequest = Static<typeof BatchRunReportsRequestSchema>

export const RunReportResponseSchema = Type.Object(
  {
    dimensionHeaders: Type.Optional(
      Type.Array(DimensionHeaderSchema, {
        description:
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runReport". Useful to distinguish between response types in JSON.',
      }),
    ),
    maximums: Type.Optional(
      Type.Array(RowSchema, { description: 'If requested, the maximum values of metrics.' }),
    ),
    metadata: Type.Optional(ResponseMetaDataSchema),
    metricHeaders: Type.Optional(
      Type.Array(MetricHeaderSchema, {
        description:
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      }),
    ),
    minimums: Type.Optional(
      Type.Array(RowSchema, { description: 'If requested, the minimum values of metrics.' }),
    ),
    propertyQuota: Type.Optional(PropertyQuotaSchema),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
    rows: Type.Optional(
      Type.Array(RowSchema, {
        description: 'Rows of dimension value combinations and metric values in the report.',
      }),
    ),
    totals: Type.Optional(
      Type.Array(RowSchema, { description: 'If requested, the totaled values of metrics.' }),
    ),
  },
  {
    ref: 'RunReportResponse',
    description: 'The response report table corresponding to a request.',
  },
)

export type RunReportResponse = Static<typeof RunReportResponseSchema>

export const BatchRunReportsResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunReports". Useful to distinguish between response types in JSON.',
      }),
    ),
    reports: Type.Optional(
      Type.Array(RunReportResponseSchema, {
        description: 'Individual responses. Each response has a separate report request.',
      }),
    ),
  },
  {
    ref: 'BatchRunReportsResponse',
    description: 'The batch response containing multiple reports.',
  },
)

export type BatchRunReportsResponse = Static<typeof BatchRunReportsResponseSchema>

export const CheckCompatibilityRequestSchema = Type.Object(
  {
    compatibilityFilter: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPATIBILITY_UNSPECIFIED'),
          Type.Literal('COMPATIBLE'),
          Type.Literal('INCOMPATIBLE'),
        ],
        {
          description:
            'Filters the dimensions and metrics in the response to just this compatibility. Commonly used as `”compatibilityFilter”: “COMPATIBLE”` to only return compatible dimensions & metrics.',
        },
      ),
    ),
    dimensionFilter: Type.Optional(FilterExpressionSchema),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'The dimensions in this report. `dimensions` should be the same value as in your `runReport` request.',
      }),
    ),
    metricFilter: Type.Optional(FilterExpressionSchema),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'The metrics in this report. `metrics` should be the same value as in your `runReport` request.',
      }),
    ),
  },
  {
    ref: 'CheckCompatibilityRequest',
    description:
      "The request for compatibility information for a report's dimensions and metrics. Check compatibility provides a preview of the compatibility of a report; fields shared with the `runReport` request should be the same values as in your `runReport` request.",
  },
)

export type CheckCompatibilityRequest = Static<typeof CheckCompatibilityRequestSchema>

export const DimensionMetadataSchema = Type.Object(
  {
    apiName: Type.Optional(
      Type.String({
        description:
          "This dimension's name. Useable in [Dimension](#Dimension)'s `name`. For example, `eventName`.",
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The display name of the category that this dimension belongs to. Similar dimensions and metrics are categorized together.',
      }),
    ),
    customDefinition: Type.Optional(
      Type.Boolean({
        description:
          'True if the dimension is custom to this property. This includes user, event, & item scoped custom dimensions; to learn more about custom dimensions, see https://support.google.com/analytics/answer/14240153. This also include custom channel groups; to learn more about custom channel groups, see https://support.google.com/analytics/answer/13051316.',
      }),
    ),
    deprecatedApiNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Still usable but deprecated names for this dimension. If populated, this dimension is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the dimension will be available only by `apiName`.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of how this dimension is used and calculated.' }),
    ),
    uiName: Type.Optional(
      Type.String({
        description:
          "This dimension's name within the Google Analytics user interface. For example, `Event name`.",
      }),
    ),
  },
  { ref: 'DimensionMetadata', description: 'Explains a dimension.' },
)

export type DimensionMetadata = Static<typeof DimensionMetadataSchema>

export const DimensionCompatibilitySchema = Type.Object(
  {
    compatibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPATIBILITY_UNSPECIFIED'),
          Type.Literal('COMPATIBLE'),
          Type.Literal('INCOMPATIBLE'),
        ],
        {
          description:
            'The compatibility of this dimension. If the compatibility is COMPATIBLE, this dimension can be successfully added to the report.',
        },
      ),
    ),
    dimensionMetadata: Type.Optional(DimensionMetadataSchema),
  },
  { ref: 'DimensionCompatibility', description: 'The compatibility for a single dimension.' },
)

export type DimensionCompatibility = Static<typeof DimensionCompatibilitySchema>

export const MetricMetadataSchema = Type.Object(
  {
    apiName: Type.Optional(
      Type.String({
        description:
          "A metric name. Useable in [Metric](#Metric)'s `name`. For example, `eventCount`.",
      }),
    ),
    blockedReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BLOCKED_REASON_UNSPECIFIED'),
          Type.Literal('NO_REVENUE_METRICS'),
          Type.Literal('NO_COST_METRICS'),
        ]),
        {
          description:
            'If reasons are specified, your access is blocked to this metric for this property. API requests from you to this property for this metric will succeed; however, the report will contain only zeros for this metric. API requests with metric filters on blocked metrics will fail. If reasons are empty, you have access to this metric. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
        },
      ),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The display name of the category that this metrics belongs to. Similar dimensions and metrics are categorized together.',
      }),
    ),
    customDefinition: Type.Optional(
      Type.Boolean({ description: 'True if the metric is a custom metric for this property.' }),
    ),
    deprecatedApiNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Still usable but deprecated names for this metric. If populated, this metric is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the metric will be available only by `apiName`.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of how this metric is used and calculated.' }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          "The mathematical expression for this derived metric. Can be used in [Metric](#Metric)'s `expression` field for equivalent reports. Most metrics are not expressions, and for non-expressions, this field is empty.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_INTEGER'),
          Type.Literal('TYPE_FLOAT'),
          Type.Literal('TYPE_SECONDS'),
          Type.Literal('TYPE_MILLISECONDS'),
          Type.Literal('TYPE_MINUTES'),
          Type.Literal('TYPE_HOURS'),
          Type.Literal('TYPE_STANDARD'),
          Type.Literal('TYPE_CURRENCY'),
          Type.Literal('TYPE_FEET'),
          Type.Literal('TYPE_MILES'),
          Type.Literal('TYPE_METERS'),
          Type.Literal('TYPE_KILOMETERS'),
        ],
        { description: 'The type of this metric.' },
      ),
    ),
    uiName: Type.Optional(
      Type.String({
        description:
          "This metric's name within the Google Analytics user interface. For example, `Event count`.",
      }),
    ),
  },
  { ref: 'MetricMetadata', description: 'Explains a metric.' },
)

export type MetricMetadata = Static<typeof MetricMetadataSchema>

export const MetricCompatibilitySchema = Type.Object(
  {
    compatibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPATIBILITY_UNSPECIFIED'),
          Type.Literal('COMPATIBLE'),
          Type.Literal('INCOMPATIBLE'),
        ],
        {
          description:
            'The compatibility of this metric. If the compatibility is COMPATIBLE, this metric can be successfully added to the report.',
        },
      ),
    ),
    metricMetadata: Type.Optional(MetricMetadataSchema),
  },
  { ref: 'MetricCompatibility', description: 'The compatibility for a single metric.' },
)

export type MetricCompatibility = Static<typeof MetricCompatibilitySchema>

export const CheckCompatibilityResponseSchema = Type.Object(
  {
    dimensionCompatibilities: Type.Optional(
      Type.Array(DimensionCompatibilitySchema, {
        description: 'The compatibility of each dimension.',
      }),
    ),
    metricCompatibilities: Type.Optional(
      Type.Array(MetricCompatibilitySchema, { description: 'The compatibility of each metric.' }),
    ),
  },
  {
    ref: 'CheckCompatibilityResponse',
    description: 'The compatibility response with the compatibility of each dimension & metric.',
  },
)

export type CheckCompatibilityResponse = Static<typeof CheckCompatibilityResponseSchema>

export const ListAudienceExportsResponseSchema = Type.Object(
  {
    audienceExports: Type.Optional(
      Type.Array(AudienceExportSchema, { description: 'Each audience export for a property.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListAudienceExportsResponse',
    description: 'A list of all audience exports for a property.',
  },
)

export type ListAudienceExportsResponse = Static<typeof ListAudienceExportsResponseSchema>

export const MetadataSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(DimensionMetadataSchema, { description: 'The dimension descriptions.' }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricMetadataSchema, { description: 'The metric descriptions.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name of this metadata.' })),
  },
  {
    ref: 'Metadata',
    description: 'The dimensions, metrics and comparisons currently accepted in reporting methods.',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const MinuteRangeSchema = Type.Object(
  {
    endMinutesAgo: Type.Optional(
      Type.Integer({
        description:
          'The inclusive end minute for the query as a number of minutes before now. Cannot be before `startMinutesAgo`. For example, `"endMinutesAgo": 15` specifies the report should include event data from prior to 15 minutes ago. If unspecified, `endMinutesAgo` is defaulted to 0. Standard Analytics properties can request any minute in the last 30 minutes of event data (`endMinutesAgo <= 29`), and 360 Analytics properties can request any minute in the last 60 minutes of event data (`endMinutesAgo <= 59`).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Assigns a name to this minute range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, minute ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
      }),
    ),
    startMinutesAgo: Type.Optional(
      Type.Integer({
        description:
          'The inclusive start minute for the query as a number of minutes before now. For example, `"startMinutesAgo": 29` specifies the report should include event data from 29 minutes ago and after. Cannot be after `endMinutesAgo`. If unspecified, `startMinutesAgo` is defaulted to 29. Standard Analytics properties can request up to the last 30 minutes of event data (`startMinutesAgo <= 29`), and 360 Analytics properties can request up to the last 60 minutes of event data (`startMinutesAgo <= 59`).',
      }),
    ),
  },
  {
    ref: 'MinuteRange',
    description:
      'A contiguous set of minutes: `startMinutesAgo`, `startMinutesAgo + 1`, ..., `endMinutesAgo`. Requests are allowed up to 2 minute ranges.',
  },
)

export type MinuteRange = Static<typeof MinuteRangeSchema>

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
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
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
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const QueryAudienceExportRequestSchema = Type.Object(
  {
    limit: Type.Optional(
      Type.String({
        description:
          "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
      }),
    ),
    offset: Type.Optional(
      Type.String({
        description:
          'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
  },
  {
    ref: 'QueryAudienceExportRequest',
    description: 'A request to list users in an audience export.',
  },
)

export type QueryAudienceExportRequest = Static<typeof QueryAudienceExportRequestSchema>

export const V1betaAudienceDimensionValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'Value as a string if the dimension type is a string.' }),
    ),
  },
  { ref: 'V1betaAudienceDimensionValue', description: 'The value of a dimension.' },
)

export type V1betaAudienceDimensionValue = Static<typeof V1betaAudienceDimensionValueSchema>

export const V1betaAudienceRowSchema = Type.Object(
  {
    dimensionValues: Type.Optional(
      Type.Array(V1betaAudienceDimensionValueSchema, {
        description:
          'Each dimension value attribute for an audience user. One dimension value will be added for each dimension column requested.',
      }),
    ),
  },
  {
    ref: 'V1betaAudienceRow',
    description: 'Dimension value attributes for the audience user row.',
  },
)

export type V1betaAudienceRow = Static<typeof V1betaAudienceRowSchema>

export const QueryAudienceExportResponseSchema = Type.Object(
  {
    audienceExport: Type.Optional(AudienceExportSchema),
    audienceRows: Type.Optional(
      Type.Array(V1betaAudienceRowSchema, {
        description:
          "Rows for each user in an audience export. The number of rows in this response will be less than or equal to request's page size.",
      }),
    ),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          'The total number of rows in the AudienceExport result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
  },
  { ref: 'QueryAudienceExportResponse', description: 'A list of users in an audience export.' },
)

export type QueryAudienceExportResponse = Static<typeof QueryAudienceExportResponseSchema>

export const RunRealtimeReportRequestSchema = Type.Object(
  {
    dimensionFilter: Type.Optional(FilterExpressionSchema),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, { description: 'The dimensions requested and displayed.' }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value.",
      }),
    ),
    metricAggregations: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('METRIC_AGGREGATION_UNSPECIFIED'),
          Type.Literal('TOTAL'),
          Type.Literal('MINIMUM'),
          Type.Literal('MAXIMUM'),
          Type.Literal('COUNT'),
        ]),
        {
          description:
            'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
        },
      ),
    ),
    metricFilter: Type.Optional(FilterExpressionSchema),
    metrics: Type.Optional(
      Type.Array(MetricSchema, { description: 'The metrics requested and displayed.' }),
    ),
    minuteRanges: Type.Optional(
      Type.Array(MinuteRangeSchema, {
        description:
          'The minute ranges of event data to read. If unspecified, one minute range for the last 30 minutes will be used. If multiple minute ranges are requested, each response row will contain a zero based minute range index. If two minute ranges overlap, the event data for the overlapping minutes is included in the response rows for both minute ranges.',
      }),
    ),
    orderBys: Type.Optional(
      Type.Array(OrderBySchema, { description: 'Specifies how rows are ordered in the response.' }),
    ),
    returnPropertyQuota: Type.Optional(
      Type.Boolean({
        description:
          "Toggles whether to return the current state of this Analytics Property's Realtime quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
      }),
    ),
  },
  { ref: 'RunRealtimeReportRequest', description: 'The request to generate a realtime report.' },
)

export type RunRealtimeReportRequest = Static<typeof RunRealtimeReportRequestSchema>

export const RunRealtimeReportResponseSchema = Type.Object(
  {
    dimensionHeaders: Type.Optional(
      Type.Array(DimensionHeaderSchema, {
        description:
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runRealtimeReport". Useful to distinguish between response types in JSON.',
      }),
    ),
    maximums: Type.Optional(
      Type.Array(RowSchema, { description: 'If requested, the maximum values of metrics.' }),
    ),
    metricHeaders: Type.Optional(
      Type.Array(MetricHeaderSchema, {
        description:
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      }),
    ),
    minimums: Type.Optional(
      Type.Array(RowSchema, { description: 'If requested, the minimum values of metrics.' }),
    ),
    propertyQuota: Type.Optional(PropertyQuotaSchema),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response and the `limit` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows.',
      }),
    ),
    rows: Type.Optional(
      Type.Array(RowSchema, {
        description: 'Rows of dimension value combinations and metric values in the report.',
      }),
    ),
    totals: Type.Optional(
      Type.Array(RowSchema, { description: 'If requested, the totaled values of metrics.' }),
    ),
  },
  {
    ref: 'RunRealtimeReportResponse',
    description: 'The response realtime report table corresponding to a request.',
  },
)

export type RunRealtimeReportResponse = Static<typeof RunRealtimeReportResponseSchema>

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
