import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActiveMetricRestrictionSchema = z
  .object({
    metricName: z
      .string()
      .meta({ description: 'The name of the restricted metric.' })
      .exactOptional(),
    restrictedMetricTypes: z
      .array(z.enum(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA']))
      .meta({ description: "The reason for this metric's restriction." })
      .exactOptional(),
  })
  .meta({ description: 'A metric actively restricted in creating the report.' })

export type ActiveMetricRestriction = z.infer<typeof ActiveMetricRestrictionSchema>

export const V1betaAudienceDimensionSchema = z
  .object({
    dimensionName: z
      .string()
      .meta({
        description:
          'Optional. The API name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-api-schema#dimensions) for the list of dimension names.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An audience dimension is a user attribute. Specific user attributed are requested and then later returned in the `QueryAudienceExportResponse`.',
  })

export type V1betaAudienceDimension = z.infer<typeof V1betaAudienceDimensionSchema>

export const AudienceExportSchema = z
  .object({
    audience: z
      .string()
      .meta({
        description:
          'Required. The audience resource name. This resource name identifies the audience being listed and is shared between the Analytics Data & Admin APIs. Format: `properties/{property}/audiences/{audience}`',
      })
      .exactOptional(),
    audienceDisplayName: z
      .string()
      .meta({
        description:
          'Output only. The descriptive display name for this audience. For example, "Purchasers".',
        readOnly: true,
      })
      .exactOptional(),
    beginCreatingTime: z
      .string()
      .meta({
        description:
          'Output only. The time when CreateAudienceExport was called and the AudienceExport began the `CREATING` state.',
        readOnly: true,
      })
      .exactOptional(),
    creationQuotaTokensCharged: z
      .int32()
      .meta({
        description:
          'Output only. The total quota tokens charged during creation of the AudienceExport. Because this token count is based on activity from the `CREATING` state, this tokens charged will be fixed once an AudienceExport enters the `ACTIVE` or `FAILED` states.',
        readOnly: true,
      })
      .exactOptional(),
    dimensions: z
      .array(V1betaAudienceDimensionSchema)
      .meta({
        description: 'Required. The dimensions requested and displayed in the query response.',
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description:
          'Output only. Error message is populated when an audience export fails during creation. A common reason for such a failure is quota exhaustion.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Identifier. The audience export resource name assigned during creation. This resource name identifies this `AudienceExport`. Format: `properties/{property}/audienceExports/{audience_export}`',
        readOnly: true,
      })
      .exactOptional(),
    percentageCompleted: z
      .number()
      .meta({
        description:
          'Output only. The percentage completed for this audience export ranging between 0 to 100.',
        readOnly: true,
      })
      .exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description: 'Output only. The total number of rows in the AudienceExport result.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'FAILED'])
      .meta({
        description: 'Output only. The current state for this AudienceExport.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An audience export is a list of users in an audience at the time of the list's creation. One audience may have multiple audience exports created for different days.",
  })

export type AudienceExport = z.infer<typeof AudienceExportSchema>

export const AudienceListMetadataSchema = z
  .object({})
  .meta({ description: 'This metadata is currently blank.' })

export type AudienceListMetadata = z.infer<typeof AudienceListMetadataSchema>

export const CohortReportSettingsSchema = z
  .object({
    accumulate: z
      .boolean()
      .meta({
        description:
          'If true, accumulates the result from first touch day to the end day. Not supported in `RunReportRequest`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Optional settings of a cohort report.' })

export type CohortReportSettings = z.infer<typeof CohortReportSettingsSchema>

export const DateRangeSchema = z
  .object({
    endDate: z
      .string()
      .meta({
        description:
          "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `start_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Assigns a name to this date range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `end_date`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the property's reporting time zone.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A contiguous set of days: `startDate`, `startDate + 1`, ..., `endDate`. Requests are allowed up to 4 date ranges.',
  })

export type DateRange = z.infer<typeof DateRangeSchema>

export const CohortSchema = z
  .object({
    dateRange: DateRangeSchema.meta({
      description:
        "The cohort selects users whose first touch date is between start date and end date defined in the `dateRange`. This `dateRange` does not specify the full date range of event data that is present in a cohort report. In a cohort report, this `dateRange` is extended by the granularity and offset present in the `cohortsRange`; event data for the extended reporting date range is present in a cohort report. In a cohort request, this `dateRange` is required and the `dateRanges` in the `RunReportRequest` or `RunPivotReportRequest` must be unspecified. This `dateRange` should generally be aligned with the cohort's granularity. If `CohortsRange` uses daily granularity, this `dateRange` can be a single day. If `CohortsRange` uses weekly granularity, this `dateRange` can be aligned to a week boundary, starting at Sunday and ending Saturday. If `CohortsRange` uses monthly granularity, this `dateRange` can be aligned to a month, starting at the first and ending on the last day of the month.",
    }).exactOptional(),
    dimension: z
      .string()
      .meta({
        description: 'Dimension used by the cohort. Required and only supports `firstSessionDate`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Assigns a name to this cohort. The dimension `cohort` is valued to this name in a report response. If set, cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named by their zero based index `cohort_0`, `cohort_1`, etc.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a cohort selection criteria. A cohort is a group of users who share a common characteristic. For example, users with the same `firstSessionDate` belong to the same cohort.',
  })

export type Cohort = z.infer<typeof CohortSchema>

export const CohortsRangeSchema = z
  .object({
    endOffset: z
      .int32()
      .meta({
        description:
          'Required. `endOffset` specifies the end date of the extended reporting date range for a cohort report. `endOffset` can be any positive integer but is commonly set to 5 to 10 so that reports contain data on the cohort for the next several granularity time periods. If `granularity` is `DAILY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset` days. If `granularity` is `WEEKLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 7` days. If `granularity` is `MONTHLY`, the `endDate` of the extended reporting date range is `endDate` of the cohort plus `endOffset * 30` days.',
      })
      .exactOptional(),
    granularity: z
      .enum(['GRANULARITY_UNSPECIFIED', 'DAILY', 'WEEKLY', 'MONTHLY'])
      .meta({
        description:
          'Required. The granularity used to interpret the `startOffset` and `endOffset` for the extended reporting date range for a cohort report.',
      })
      .exactOptional(),
    startOffset: z
      .int32()
      .meta({
        description:
          '`startOffset` specifies the start date of the extended reporting date range for a cohort report. `startOffset` is commonly set to 0 so that reports contain data from the acquisition of the cohort forward. If `granularity` is `DAILY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset` days. If `granularity` is `WEEKLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 7` days. If `granularity` is `MONTHLY`, the `startDate` of the extended reporting date range is `startDate` of the cohort plus `startOffset * 30` days.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures the extended reporting date range for a cohort report. Specifies an offset duration to follow the cohorts over.',
  })

export type CohortsRange = z.infer<typeof CohortsRangeSchema>

export const CohortSpecSchema = z
  .object({
    cohortReportSettings: CohortReportSettingsSchema.meta({
      description: 'Optional settings for a cohort report.',
    }).exactOptional(),
    cohorts: z
      .array(CohortSchema)
      .meta({
        description:
          'Defines the selection criteria to group users into cohorts. Most cohort reports define only a single cohort. If multiple cohorts are specified, each cohort can be recognized in the report by their name.',
      })
      .exactOptional(),
    cohortsRange: CohortsRangeSchema.meta({
      description:
        'Cohort reports follow cohorts over an extended reporting date range. This range specifies an offset duration to follow the cohorts over.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The specification of cohorts for a cohort report. Cohort reports create a time series of user retention for the cohort. For example, you could select the cohort of users that were acquired in the first week of September and follow that cohort for the next six weeks. Selecting the users acquired in the first week of September cohort is specified in the `cohort` object. Following that cohort for the next six weeks is specified in the `cohortsRange` object. For examples, see [Cohort Report Examples](https://developers.google.com/analytics/devguides/reporting/data/v1/advanced#cohort_report_examples). The report response could show a weekly time series where say your app has retained 60% of this cohort after three weeks and 25% of this cohort after six weeks. These two percentages can be calculated by the metric `cohortActiveUsers/cohortTotalUsers` and will be separate rows in the report.',
  })

export type CohortSpec = z.infer<typeof CohortSpecSchema>

export const NumericValueSchema = z
  .object({
    doubleValue: z.number().meta({ description: 'Double value' }).exactOptional(),
    int64Value: z.string().meta({ description: 'Integer value' }).exactOptional(),
  })
  .meta({ description: 'To represent a number.' })

export type NumericValue = z.infer<typeof NumericValueSchema>

export const BetweenFilterSchema = z
  .object({
    fromValue: NumericValueSchema.meta({ description: 'Begins with this number.' }).exactOptional(),
    toValue: NumericValueSchema.meta({ description: 'Ends with this number.' }).exactOptional(),
  })
  .meta({ description: 'To express that the result needs to be between two numbers (inclusive).' })

export type BetweenFilter = z.infer<typeof BetweenFilterSchema>

export const InListFilterSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'If true, the string value is case sensitive.' })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'The list of string values. Must be non-empty.' })
      .exactOptional(),
  })
  .meta({ description: 'The result needs to be in a list of string values.' })

export type InListFilter = z.infer<typeof InListFilterSchema>

export const NumericFilterSchema = z
  .object({
    operation: z
      .enum([
        'OPERATION_UNSPECIFIED',
        'EQUAL',
        'LESS_THAN',
        'LESS_THAN_OR_EQUAL',
        'GREATER_THAN',
        'GREATER_THAN_OR_EQUAL',
      ])
      .meta({ description: 'The operation type for this filter.' })
      .exactOptional(),
    value: NumericValueSchema.meta({
      description: 'A numeric value or a date value.',
    }).exactOptional(),
  })
  .meta({ description: 'Filters for numeric or date values.' })

export type NumericFilter = z.infer<typeof NumericFilterSchema>

export const StringFilterSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'If true, the string value is case sensitive.' })
      .exactOptional(),
    matchType: z
      .enum([
        'MATCH_TYPE_UNSPECIFIED',
        'EXACT',
        'BEGINS_WITH',
        'ENDS_WITH',
        'CONTAINS',
        'FULL_REGEXP',
        'PARTIAL_REGEXP',
      ])
      .meta({ description: 'The match type for this filter.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The string value used for the matching.' })
      .exactOptional(),
  })
  .meta({ description: 'The filter for string' })

export type StringFilter = z.infer<typeof StringFilterSchema>

export const FilterSchema = z
  .object({
    betweenFilter: BetweenFilterSchema.meta({
      description: 'A filter for two values.',
    }).exactOptional(),
    fieldName: z
      .string()
      .meta({
        description:
          "The dimension name or metric name. In most methods, dimensions & metrics can be used for the first time in this field. However in a RunPivotReportRequest, this field must be additionally specified by name in the RunPivotReportRequest's dimensions or metrics.",
      })
      .exactOptional(),
    inListFilter: InListFilterSchema.meta({
      description: 'A filter for in list values.',
    }).exactOptional(),
    numericFilter: NumericFilterSchema.meta({
      description: 'A filter for numeric or date values.',
    }).exactOptional(),
    stringFilter: StringFilterSchema.meta({
      description: 'Strings related filter.',
    }).exactOptional(),
  })
  .meta({ description: 'An expression to filter dimension or metric values.' })

export type Filter = z.infer<typeof FilterSchema>

type FilterExpressionType = {
  andGroup?: z.infer<typeof FilterExpressionListSchema>
  filter?: z.infer<typeof FilterSchema>
  notExpression?: FilterExpressionType
  orGroup?: z.infer<typeof FilterExpressionListSchema>
}

export const FilterExpressionSchema: z.ZodType<FilterExpressionType> = z
  .object({
    andGroup: z
      .lazy(() => FilterExpressionListSchema)
      .meta({ description: 'The FilterExpressions in and_group have an AND relationship.' })
      .exactOptional(),
    filter: FilterSchema.meta({
      description:
        "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
    }).exactOptional(),
    notExpression: z
      .lazy(() => FilterExpressionSchema)
      .meta({ description: 'The FilterExpression is NOT of not_expression.' })
      .exactOptional(),
    orGroup: z
      .lazy(() => FilterExpressionListSchema)
      .meta({ description: 'The FilterExpressions in or_group have an OR relationship.' })
      .exactOptional(),
  })
  .meta({
    description:
      'To express dimension or metric filters. The fields in the same FilterExpression need to be either all dimensions or all metrics.',
  })

export type FilterExpression = z.infer<typeof FilterExpressionSchema>

type FilterExpressionListType = { expressions?: z.infer<typeof FilterExpressionSchema>[] }

export const FilterExpressionListSchema: z.ZodType<FilterExpressionListType> = z
  .object({
    expressions: z
      .array(z.lazy(() => FilterExpressionSchema))
      .meta({ description: 'A list of filter expressions.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of filter expressions.' })

export type FilterExpressionList = z.infer<typeof FilterExpressionListSchema>

export const ConcatenateExpressionSchema = z
  .object({
    delimiter: z
      .string()
      .meta({
        description:
          'The delimiter placed between dimension names. Delimiters are often single characters such as "|" or "," but can be longer strings. If a dimension value contains the delimiter, both will be present in response with no distinction. For example if dimension 1 value = "US,FR", dimension 2 value = "JP", and delimiter = ",", then the response will contain "US,FR,JP".',
      })
      .exactOptional(),
    dimensionNames: z
      .array(z.string())
      .meta({
        description:
          'Names of dimensions. The names must refer back to names in the dimensions field of the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Used to combine dimension values to a single dimension.' })

export type ConcatenateExpression = z.infer<typeof ConcatenateExpressionSchema>

export const CaseExpressionSchema = z
  .object({
    dimensionName: z
      .string()
      .meta({
        description:
          'Name of a dimension. The name must refer back to a name in dimensions field of the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Used to convert a dimension value to a single case.' })

export type CaseExpression = z.infer<typeof CaseExpressionSchema>

export const DimensionExpressionSchema = z
  .object({
    concatenate: ConcatenateExpressionSchema.meta({
      description:
        'Used to combine dimension values to a single dimension. For example, dimension "country, city": concatenate(country, ", ", city).',
    }).exactOptional(),
    lowerCase: CaseExpressionSchema.meta({
      description: 'Used to convert a dimension value to lower case.',
    }).exactOptional(),
    upperCase: CaseExpressionSchema.meta({
      description: 'Used to convert a dimension value to upper case.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Used to express a dimension which is the result of a formula of multiple dimensions. Example usages: 1) lower_case(dimension) 2) concatenate(dimension1, symbol, dimension2).',
  })

export type DimensionExpression = z.infer<typeof DimensionExpressionSchema>

export const DimensionSchema = z
  .object({
    dimensionExpression: DimensionExpressionSchema.meta({
      description:
        'One dimension can be the result of an expression of multiple dimensions. For example, dimension "country, city": concatenate(country, ", ", city).',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the dimension. See the [API Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) for the list of dimension names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#dimensions) for the list of dimension names supported by the `runRealtimeReport` method. See [Funnel Dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#dimensions) for the list of dimension names supported by the `runFunnelReport` method. If `dimensionExpression` is specified, `name` can be any string that you would like within the allowed character set. For example if a `dimensionExpression` concatenates `country` and `city`, you could call that dimension `countryAndCity`. Dimension names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Dimensions are referenced by `name` in `dimensionFilter`, `orderBys`, `dimensionExpression`, and `pivots`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dimensions are attributes of your data. For example, the dimension city indicates the city from which an event originates. Dimension values in report responses are strings; for example, the city could be "Paris" or "New York". Requests are allowed up to 9 dimensions.',
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const MetricSchema = z
  .object({
    expression: z
      .string()
      .meta({
        description:
          'A mathematical expression for derived metrics. For example, the metric Event count per user is `eventCount/totalUsers`.',
      })
      .exactOptional(),
    invisible: z
      .boolean()
      .meta({
        description:
          'Indicates if a metric is invisible in the report response. If a metric is invisible, the metric will not produce a column in the response, but can be used in `metricFilter`, `orderBys`, or a metric `expression`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the metric. See the [API Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) for the list of metric names supported by core reporting methods such as `runReport` and `batchRunReports`. See [Realtime Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema#metrics) for the list of metric names supported by the `runRealtimeReport` method. See [Funnel Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema#metrics) for the list of metric names supported by the `runFunnelReport` method. If `expression` is specified, `name` can be any string that you would like within the allowed character set. For example if `expression` is `screenPageViews/sessions`, you could call that metric's name = `viewsPerSession`. Metric names that you choose must match the regular expression `^[a-zA-Z0-9_]$`. Metrics are referenced by `name` in `metricFilter`, `orderBys`, and metric `expression`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The quantitative measurements of a report. For example, the metric `eventCount` is the total number of events. Requests are allowed up to 10 metrics.',
  })

export type Metric = z.infer<typeof MetricSchema>

export const DimensionOrderBySchema = z
  .object({
    dimensionName: z
      .string()
      .meta({ description: 'A dimension name in the request to order by.' })
      .exactOptional(),
    orderType: z
      .enum(['ORDER_TYPE_UNSPECIFIED', 'ALPHANUMERIC', 'CASE_INSENSITIVE_ALPHANUMERIC', 'NUMERIC'])
      .meta({ description: 'Controls the rule for dimension value ordering.' })
      .exactOptional(),
  })
  .meta({ description: 'Sorts by dimension values.' })

export type DimensionOrderBy = z.infer<typeof DimensionOrderBySchema>

export const MetricOrderBySchema = z
  .object({
    metricName: z
      .string()
      .meta({ description: 'A metric name in the request to order by.' })
      .exactOptional(),
  })
  .meta({ description: 'Sorts by metric values.' })

export type MetricOrderBy = z.infer<typeof MetricOrderBySchema>

export const PivotSelectionSchema = z
  .object({
    dimensionName: z
      .string()
      .meta({ description: 'Must be a dimension name from the request.' })
      .exactOptional(),
    dimensionValue: z
      .string()
      .meta({ description: 'Order by only when the named dimension is this value.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A pair of dimension names and values. Rows with this dimension pivot pair are ordered by the metric\'s value. For example if pivots = {{"browser", "Chrome"}} and metric_name = "Sessions", then the rows will be sorted based on Sessions in Chrome. ---------|----------|----------------|----------|---------------- | Chrome | Chrome | Safari | Safari ---------|----------|----------------|----------|---------------- Country | Sessions | Pages/Sessions | Sessions | Pages/Sessions ---------|----------|----------------|----------|---------------- US | 2 | 2 | 3 | 1 ---------|----------|----------------|----------|---------------- Canada | 3 | 1 | 4 | 1 ---------|----------|----------------|----------|----------------',
  })

export type PivotSelection = z.infer<typeof PivotSelectionSchema>

export const PivotOrderBySchema = z
  .object({
    metricName: z
      .string()
      .meta({
        description:
          'In the response to order by, order rows by this column. Must be a metric name from the request.',
      })
      .exactOptional(),
    pivotSelections: z
      .array(PivotSelectionSchema)
      .meta({
        description:
          "Used to select a dimension name and value pivot. If multiple pivot selections are given, the sort occurs on rows where all pivot selection dimension name and value pairs match the row's dimension name and value pair.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Sorts by a pivot column group.' })

export type PivotOrderBy = z.infer<typeof PivotOrderBySchema>

export const OrderBySchema = z
  .object({
    desc: z.boolean().meta({ description: 'If true, sorts by descending order.' }).exactOptional(),
    dimension: DimensionOrderBySchema.meta({
      description: "Sorts results by a dimension's values.",
    }).exactOptional(),
    metric: MetricOrderBySchema.meta({
      description: "Sorts results by a metric's values.",
    }).exactOptional(),
    pivot: PivotOrderBySchema.meta({
      description: "Sorts results by a metric's values within a pivot column group.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Order bys define how rows will be sorted in the response. For example, ordering rows by descending event count is one ordering, and ordering rows by the event name string is a different ordering.',
  })

export type OrderBy = z.infer<typeof OrderBySchema>

export const PivotSchema = z
  .object({
    fieldNames: z
      .array(z.string())
      .meta({
        description:
          'Dimension names for visible columns in the report response. Including "dateRange" produces a date range column; for each row in the response, dimension values in the date range column will indicate the corresponding date range from the request.',
      })
      .exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          'The number of unique combinations of dimension values to return in this pivot. The `limit` parameter is required. A `limit` of 10,000 is common for single pivot requests. The product of the `limit` for each `pivot` in a `RunPivotReportRequest` must not exceed 250,000. For example, a two pivot request with `limit: 1000` in each pivot will fail because the product is `1,000,000`.',
      })
      .exactOptional(),
    metricAggregations: z
      .array(z.enum(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']))
      .meta({
        description:
          'Aggregate the metrics by dimensions in this pivot using the specified metric_aggregations.',
      })
      .exactOptional(),
    offset: z
      .string()
      .meta({ description: 'The row count of the start row. The first row is counted as row 0.' })
      .exactOptional(),
    orderBys: z
      .array(OrderBySchema)
      .meta({
        description:
          'Specifies how dimensions are ordered in the pivot. In the first Pivot, the OrderBys determine Row and PivotDimensionHeader ordering; in subsequent Pivots, the OrderBys determine only PivotDimensionHeader ordering. Dimensions specified in these OrderBys must be a subset of Pivot.field_names.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the visible dimension columns and rows in the report response.' })

export type Pivot = z.infer<typeof PivotSchema>

export const RunPivotReportRequestSchema = z
  .object({
    cohortSpec: CohortSpecSchema.meta({
      description:
        "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
    }).exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
      })
      .exactOptional(),
    dateRanges: z
      .array(DateRangeSchema)
      .meta({
        description:
          'The date range to retrieve event data for the report. If multiple date ranges are specified, event data from each date range is used in the report. A special dimension with field name "dateRange" can be included in a Pivot\'s field names; if included, the report compares between date ranges. In a cohort request, this `dateRanges` must be unspecified.',
      })
      .exactOptional(),
    dimensionFilter: FilterExpressionSchema.meta({
      description:
        'The filter clause of dimensions. Dimensions must be requested to be used in this filter. Metrics cannot be used in this filter.',
    }).exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'The dimensions requested. All defined dimensions must be used by one of the following: dimension_expression, dimension_filter, pivots, order_bys.',
      })
      .exactOptional(),
    keepEmptyRows: z
      .boolean()
      .meta({
        description:
          'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
      })
      .exactOptional(),
    metricFilter: FilterExpressionSchema.meta({
      description:
        'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Metrics must be requested to be used in this filter. Dimensions cannot be used in this filter.',
    }).exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'The metrics requested, at least one metric needs to be specified. All defined metrics must be used by one of the following: metric_expression, metric_filter, order_bys.',
      })
      .exactOptional(),
    pivots: z
      .array(PivotSchema)
      .meta({
        description:
          "Describes the visual format of the report's dimensions in columns or rows. The union of the fieldNames (dimension names) in all pivots must be a subset of dimension names defined in Dimensions. No two pivots can share a dimension. A dimension is only visible if it appears in a pivot.",
      })
      .exactOptional(),
    property: z
      .string()
      .meta({
        description:
          'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
      })
      .exactOptional(),
    returnPropertyQuota: z
      .boolean()
      .meta({
        description:
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request to generate a pivot report.' })

export type RunPivotReportRequest = z.infer<typeof RunPivotReportRequestSchema>

export const BatchRunPivotReportsRequestSchema = z
  .object({
    requests: z
      .array(RunPivotReportRequestSchema)
      .meta({
        description:
          'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The batch request containing multiple pivot report requests.' })

export type BatchRunPivotReportsRequest = z.infer<typeof BatchRunPivotReportsRequestSchema>

export const DimensionValueSchema = z
  .object({
    value: z
      .string()
      .meta({ description: 'Value as a string if the dimension type is a string.' })
      .exactOptional(),
  })
  .meta({ description: 'The value of a dimension.' })

export type DimensionValue = z.infer<typeof DimensionValueSchema>

export const MetricValueSchema = z
  .object({
    value: z
      .string()
      .meta({ description: 'Measurement value. See MetricHeader for type.' })
      .exactOptional(),
  })
  .meta({ description: 'The value of a metric.' })

export type MetricValue = z.infer<typeof MetricValueSchema>

export const RowSchema = z
  .object({
    dimensionValues: z
      .array(DimensionValueSchema)
      .meta({
        description:
          'List of requested dimension values. In a PivotReport, dimension_values are only listed for dimensions included in a pivot.',
      })
      .exactOptional(),
    metricValues: z
      .array(MetricValueSchema)
      .meta({ description: 'List of requested visible metric values.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Report data for each row. For example if RunReportRequest contains: ```none "dimensions": [ { "name": "eventName" }, { "name": "countryId" } ], "metrics": [ { "name": "eventCount" } ] ``` One row with \'in_app_purchase\' as the eventName, \'JP\' as the countryId, and 15 as the eventCount, would be: ```none "dimensionValues": [ { "value": "in_app_purchase" }, { "value": "JP" } ], "metricValues": [ { "value": "15" } ] ```',
  })

export type Row = z.infer<typeof RowSchema>

export const DimensionHeaderSchema = z
  .object({ name: z.string().meta({ description: "The dimension's name." }).exactOptional() })
  .meta({
    description:
      'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
  })

export type DimensionHeader = z.infer<typeof DimensionHeaderSchema>

export const SamplingMetadataSchema = z
  .object({
    samplesReadCount: z
      .string()
      .meta({
        description:
          "The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report.",
      })
      .exactOptional(),
    samplingSpaceSize: z
      .string()
      .meta({
        description:
          "The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. Sampling is the practice of analyzing a subset of all data in order to uncover the meaningful information in the larger data set.',
  })

export type SamplingMetadata = z.infer<typeof SamplingMetadataSchema>

export const SchemaRestrictionResponseSchema = z
  .object({
    activeMetricRestrictions: z
      .array(ActiveMetricRestrictionSchema)
      .meta({
        description:
          "All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
  })

export type SchemaRestrictionResponse = z.infer<typeof SchemaRestrictionResponseSchema>

export const ResponseMetaDataSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description:
          'The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If currency_code was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property\'s current currency_code. Currency codes are string encodings of currency types from the ISO 4217 standard (https://en.wikipedia.org/wiki/ISO_4217); for example "USD", "EUR", "JPY". To learn more, see https://support.google.com/analytics/answer/9796179.',
      })
      .exactOptional(),
    dataLossFromOtherRow: z
      .boolean()
      .meta({
        description:
          'If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report. For example, the (other) row could be dropped from the report because the request contains a filter on sessionSource = google. This parameter will still be populated if data loss from other row was present in the input aggregate data used to generate this report. To learn more, see [About the (other) row and data sampling](https://support.google.com/analytics/answer/13208658#reports).',
      })
      .exactOptional(),
    emptyReason: z
      .string()
      .meta({ description: 'If empty reason is specified, the report is empty for this reason.' })
      .exactOptional(),
    samplingMetadatas: z
      .array(SamplingMetadataSchema)
      .meta({
        description:
          'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.',
      })
      .exactOptional(),
    schemaRestrictionResponse: SchemaRestrictionResponseSchema.meta({
      description:
        'Describes the schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
    }).exactOptional(),
    subjectToThresholding: z
      .boolean()
      .meta({
        description:
          'If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'The property\'s current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
      })
      .exactOptional(),
  })
  .meta({
    description: "Response's metadata carrying additional information about the report content.",
  })

export type ResponseMetaData = z.infer<typeof ResponseMetaDataSchema>

export const MetricHeaderSchema = z
  .object({
    name: z.string().meta({ description: "The metric's name." }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: "The metric's data type." })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
  })

export type MetricHeader = z.infer<typeof MetricHeaderSchema>

export const PivotDimensionHeaderSchema = z
  .object({
    dimensionValues: z
      .array(DimensionValueSchema)
      .meta({ description: 'Values of multiple dimensions in a pivot.' })
      .exactOptional(),
  })
  .meta({ description: 'Summarizes dimension values from a row for this pivot.' })

export type PivotDimensionHeader = z.infer<typeof PivotDimensionHeaderSchema>

export const PivotHeaderSchema = z
  .object({
    pivotDimensionHeaders: z
      .array(PivotDimensionHeaderSchema)
      .meta({
        description:
          'The size is the same as the cardinality of the corresponding dimension combinations.',
      })
      .exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description:
          "The cardinality of the pivot. The total number of rows for this pivot's fields regardless of how the parameters `offset` and `limit` are specified in the request.",
      })
      .exactOptional(),
  })
  .meta({ description: "Dimensions' values in a single pivot." })

export type PivotHeader = z.infer<typeof PivotHeaderSchema>

export const QuotaStatusSchema = z
  .object({
    consumed: z.int32().meta({ description: 'Quota consumed by this request.' }).exactOptional(),
    remaining: z
      .int32()
      .meta({ description: 'Quota remaining after this request.' })
      .exactOptional(),
  })
  .meta({ description: 'Current state for a particular quota group.' })

export type QuotaStatus = z.infer<typeof QuotaStatusSchema>

export const PropertyQuotaSchema = z
  .object({
    concurrentRequests: QuotaStatusSchema.meta({
      description:
        'Standard Analytics Properties can send up to 10 concurrent requests; Analytics 360 Properties can use up to 50 concurrent requests.',
    }).exactOptional(),
    potentiallyThresholdedRequestsPerHour: QuotaStatusSchema.meta({
      description:
        'Analytics Properties can send up to 120 requests with potentially thresholded dimensions per hour. In a batch request, each report request is individually counted for this quota if the request contains potentially thresholded dimensions.',
    }).exactOptional(),
    serverErrorsPerProjectPerHour: QuotaStatusSchema.meta({
      description:
        'Standard Analytics Properties and cloud project pairs can have up to 10 server errors per hour; Analytics 360 Properties and cloud project pairs can have up to 50 server errors per hour.',
    }).exactOptional(),
    tokensPerDay: QuotaStatusSchema.meta({
      description:
        'Standard Analytics Properties can use up to 200,000 tokens per day; Analytics 360 Properties can use 2,000,000 tokens per day. Most requests consume fewer than 10 tokens.',
    }).exactOptional(),
    tokensPerHour: QuotaStatusSchema.meta({
      description:
        'Standard Analytics Properties can use up to 40,000 tokens per hour; Analytics 360 Properties can use 400,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }).exactOptional(),
    tokensPerProjectPerHour: QuotaStatusSchema.meta({
      description:
        'Analytics Properties can use up to 35% of their tokens per project per hour. This amounts to standard Analytics Properties can use up to 14,000 tokens per project per hour, and Analytics 360 Properties can use 140,000 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Current state of all quotas for this Analytics Property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
  })

export type PropertyQuota = z.infer<typeof PropertyQuotaSchema>

export const RunPivotReportResponseSchema = z
  .object({
    aggregates: z
      .array(RowSchema)
      .meta({
        description:
          'Aggregation of metric values. Can be totals, minimums, or maximums. The returned aggregations are controlled by the metric_aggregations in the pivot. The type of aggregation returned in each row is shown by the dimension_values which are set to "RESERVED_".',
      })
      .exactOptional(),
    dimensionHeaders: z
      .array(DimensionHeaderSchema)
      .meta({
        description:
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runPivotReport". Useful to distinguish between response types in JSON.',
      })
      .exactOptional(),
    metadata: ResponseMetaDataSchema.meta({
      description: 'Metadata for the report.',
    }).exactOptional(),
    metricHeaders: z
      .array(MetricHeaderSchema)
      .meta({
        description:
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      })
      .exactOptional(),
    pivotHeaders: z
      .array(PivotHeaderSchema)
      .meta({
        description:
          'Summarizes the columns and rows created by a pivot. Each pivot in the request produces one header in the response. If we have a request like this: "pivots": [{ "fieldNames": ["country", "city"] }, { "fieldNames": "eventName" }] We will have the following `pivotHeaders` in the response: "pivotHeaders" : [{ "dimensionHeaders": [{ "dimensionValues": [ { "value": "United Kingdom" }, { "value": "London" } ] }, { "dimensionValues": [ { "value": "Japan" }, { "value": "Osaka" } ] }] }, { "dimensionHeaders": [{ "dimensionValues": [{ "value": "session_start" }] }, { "dimensionValues": [{ "value": "scroll" }] }] }]',
      })
      .exactOptional(),
    propertyQuota: PropertyQuotaSchema.meta({
      description: "This Analytics Property's quota state including this request.",
    }).exactOptional(),
    rows: z
      .array(RowSchema)
      .meta({
        description: 'Rows of dimension value combinations and metric values in the report.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response pivot report table corresponding to a pivot request.' })

export type RunPivotReportResponse = z.infer<typeof RunPivotReportResponseSchema>

export const BatchRunPivotReportsResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunPivotReports". Useful to distinguish between response types in JSON.',
      })
      .exactOptional(),
    pivotReports: z
      .array(RunPivotReportResponseSchema)
      .meta({
        description: 'Individual responses. Each response has a separate pivot report request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The batch response containing multiple pivot reports.' })

export type BatchRunPivotReportsResponse = z.infer<typeof BatchRunPivotReportsResponseSchema>

export const RunReportRequestSchema = z
  .object({
    cohortSpec: CohortSpecSchema.meta({
      description:
        "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
    }).exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
      })
      .exactOptional(),
    dateRanges: z
      .array(DateRangeSchema)
      .meta({
        description:
          'Date ranges of data to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the event data for the overlapping days is included in the response rows for both date ranges. In a cohort request, this `dateRanges` must be unspecified.',
      })
      .exactOptional(),
    dimensionFilter: FilterExpressionSchema.meta({
      description:
        'Dimension filters let you ask for only specific dimension values in the report. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
    }).exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({ description: 'The dimensions requested and displayed.' })
      .exactOptional(),
    keepEmptyRows: z
      .boolean()
      .meta({
        description:
          'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
      })
      .exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
      })
      .exactOptional(),
    metricAggregations: z
      .array(z.enum(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']))
      .meta({
        description:
          'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
      })
      .exactOptional(),
    metricFilter: FilterExpressionSchema.meta({
      description:
        "The filter clause of metrics. Applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
    }).exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({ description: 'The metrics requested and displayed.' })
      .exactOptional(),
    offset: z
      .string()
      .meta({
        description:
          'The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      })
      .exactOptional(),
    orderBys: z
      .array(OrderBySchema)
      .meta({ description: 'Specifies how rows are ordered in the response.' })
      .exactOptional(),
    property: z
      .string()
      .meta({
        description:
          'A Google Analytics GA4 property identifier whose events are tracked. Specified in the URL path and not the body. To learn more, see [where to find your Property ID](https://developers.google.com/analytics/devguides/reporting/data/v1/property-id). Within a batch request, this property should either be unspecified or consistent with the batch-level property. Example: properties/1234',
      })
      .exactOptional(),
    returnPropertyQuota: z
      .boolean()
      .meta({
        description:
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request to generate a report.' })

export type RunReportRequest = z.infer<typeof RunReportRequestSchema>

export const BatchRunReportsRequestSchema = z
  .object({
    requests: z
      .array(RunReportRequestSchema)
      .meta({
        description:
          'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The batch request containing multiple report requests.' })

export type BatchRunReportsRequest = z.infer<typeof BatchRunReportsRequestSchema>

export const RunReportResponseSchema = z
  .object({
    dimensionHeaders: z
      .array(DimensionHeaderSchema)
      .meta({
        description:
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runReport". Useful to distinguish between response types in JSON.',
      })
      .exactOptional(),
    maximums: z
      .array(RowSchema)
      .meta({ description: 'If requested, the maximum values of metrics.' })
      .exactOptional(),
    metadata: ResponseMetaDataSchema.meta({
      description: 'Metadata for the report.',
    }).exactOptional(),
    metricHeaders: z
      .array(MetricHeaderSchema)
      .meta({
        description:
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      })
      .exactOptional(),
    minimums: z
      .array(RowSchema)
      .meta({ description: 'If requested, the minimum values of metrics.' })
      .exactOptional(),
    propertyQuota: PropertyQuotaSchema.meta({
      description: "This Analytics Property's quota state including this request.",
    }).exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description:
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      })
      .exactOptional(),
    rows: z
      .array(RowSchema)
      .meta({
        description: 'Rows of dimension value combinations and metric values in the report.',
      })
      .exactOptional(),
    totals: z
      .array(RowSchema)
      .meta({ description: 'If requested, the totaled values of metrics.' })
      .exactOptional(),
  })
  .meta({ description: 'The response report table corresponding to a request.' })

export type RunReportResponse = z.infer<typeof RunReportResponseSchema>

export const BatchRunReportsResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#batchRunReports". Useful to distinguish between response types in JSON.',
      })
      .exactOptional(),
    reports: z
      .array(RunReportResponseSchema)
      .meta({ description: 'Individual responses. Each response has a separate report request.' })
      .exactOptional(),
  })
  .meta({ description: 'The batch response containing multiple reports.' })

export type BatchRunReportsResponse = z.infer<typeof BatchRunReportsResponseSchema>

export const CheckCompatibilityRequestSchema = z
  .object({
    compatibilityFilter: z
      .enum(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE'])
      .meta({
        description:
          'Filters the dimensions and metrics in the response to just this compatibility. Commonly used as `”compatibilityFilter”: “COMPATIBLE”` to only return compatible dimensions & metrics.',
      })
      .exactOptional(),
    dimensionFilter: FilterExpressionSchema.meta({
      description:
        'The filter clause of dimensions. `dimensionFilter` should be the same value as in your `runReport` request.',
    }).exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'The dimensions in this report. `dimensions` should be the same value as in your `runReport` request.',
      })
      .exactOptional(),
    metricFilter: FilterExpressionSchema.meta({
      description:
        'The filter clause of metrics. `metricFilter` should be the same value as in your `runReport` request',
    }).exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'The metrics in this report. `metrics` should be the same value as in your `runReport` request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The request for compatibility information for a report's dimensions and metrics. Check compatibility provides a preview of the compatibility of a report; fields shared with the `runReport` request should be the same values as in your `runReport` request.",
  })

export type CheckCompatibilityRequest = z.infer<typeof CheckCompatibilityRequestSchema>

export const DimensionMetadataSchema = z
  .object({
    apiName: z
      .string()
      .meta({
        description:
          "This dimension's name. Useable in [Dimension](#Dimension)'s `name`. For example, `eventName`.",
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The display name of the category that this dimension belongs to. Similar dimensions and metrics are categorized together.',
      })
      .exactOptional(),
    customDefinition: z
      .boolean()
      .meta({
        description:
          'True if the dimension is custom to this property. This includes user, event, & item scoped custom dimensions; to learn more about custom dimensions, see https://support.google.com/analytics/answer/14240153. This also include custom channel groups; to learn more about custom channel groups, see https://support.google.com/analytics/answer/13051316.',
      })
      .exactOptional(),
    deprecatedApiNames: z
      .array(z.string())
      .meta({
        description:
          'Still usable but deprecated names for this dimension. If populated, this dimension is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the dimension will be available only by `apiName`.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of how this dimension is used and calculated.' })
      .exactOptional(),
    uiName: z
      .string()
      .meta({
        description:
          "This dimension's name within the Google Analytics user interface. For example, `Event name`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Explains a dimension.' })

export type DimensionMetadata = z.infer<typeof DimensionMetadataSchema>

export const DimensionCompatibilitySchema = z
  .object({
    compatibility: z
      .enum(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE'])
      .meta({
        description:
          'The compatibility of this dimension. If the compatibility is COMPATIBLE, this dimension can be successfully added to the report.',
      })
      .exactOptional(),
    dimensionMetadata: DimensionMetadataSchema.meta({
      description:
        'The dimension metadata contains the API name for this compatibility information. The dimension metadata also contains other helpful information like the UI name and description.',
    }).exactOptional(),
  })
  .meta({ description: 'The compatibility for a single dimension.' })

export type DimensionCompatibility = z.infer<typeof DimensionCompatibilitySchema>

export const MetricMetadataSchema = z
  .object({
    apiName: z
      .string()
      .meta({
        description:
          "A metric name. Useable in [Metric](#Metric)'s `name`. For example, `eventCount`.",
      })
      .exactOptional(),
    blockedReasons: z
      .array(z.enum(['BLOCKED_REASON_UNSPECIFIED', 'NO_REVENUE_METRICS', 'NO_COST_METRICS']))
      .meta({
        description:
          'If reasons are specified, your access is blocked to this metric for this property. API requests from you to this property for this metric will succeed; however, the report will contain only zeros for this metric. API requests with metric filters on blocked metrics will fail. If reasons are empty, you have access to this metric. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The display name of the category that this metrics belongs to. Similar dimensions and metrics are categorized together.',
      })
      .exactOptional(),
    customDefinition: z
      .boolean()
      .meta({ description: 'True if the metric is a custom metric for this property.' })
      .exactOptional(),
    deprecatedApiNames: z
      .array(z.string())
      .meta({
        description:
          'Still usable but deprecated names for this metric. If populated, this metric is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the metric will be available only by `apiName`.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of how this metric is used and calculated.' })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          "The mathematical expression for this derived metric. Can be used in [Metric](#Metric)'s `expression` field for equivalent reports. Most metrics are not expressions, and for non-expressions, this field is empty.",
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of this metric.' })
      .exactOptional(),
    uiName: z
      .string()
      .meta({
        description:
          "This metric's name within the Google Analytics user interface. For example, `Event count`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Explains a metric.' })

export type MetricMetadata = z.infer<typeof MetricMetadataSchema>

export const MetricCompatibilitySchema = z
  .object({
    compatibility: z
      .enum(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE'])
      .meta({
        description:
          'The compatibility of this metric. If the compatibility is COMPATIBLE, this metric can be successfully added to the report.',
      })
      .exactOptional(),
    metricMetadata: MetricMetadataSchema.meta({
      description:
        'The metric metadata contains the API name for this compatibility information. The metric metadata also contains other helpful information like the UI name and description.',
    }).exactOptional(),
  })
  .meta({ description: 'The compatibility for a single metric.' })

export type MetricCompatibility = z.infer<typeof MetricCompatibilitySchema>

export const CheckCompatibilityResponseSchema = z
  .object({
    dimensionCompatibilities: z
      .array(DimensionCompatibilitySchema)
      .meta({ description: 'The compatibility of each dimension.' })
      .exactOptional(),
    metricCompatibilities: z
      .array(MetricCompatibilitySchema)
      .meta({ description: 'The compatibility of each metric.' })
      .exactOptional(),
  })
  .meta({
    description: 'The compatibility response with the compatibility of each dimension & metric.',
  })

export type CheckCompatibilityResponse = z.infer<typeof CheckCompatibilityResponseSchema>

export const ListAudienceExportsResponseSchema = z
  .object({
    audienceExports: z
      .array(AudienceExportSchema)
      .meta({ description: 'Each audience export for a property.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of all audience exports for a property.' })

export type ListAudienceExportsResponse = z.infer<typeof ListAudienceExportsResponseSchema>

export const MetadataSchema = z
  .object({
    dimensions: z
      .array(DimensionMetadataSchema)
      .meta({ description: 'The dimension descriptions.' })
      .exactOptional(),
    metrics: z
      .array(MetricMetadataSchema)
      .meta({ description: 'The metric descriptions.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Resource name of this metadata.' }).exactOptional(),
  })
  .meta({
    description: 'The dimensions, metrics and comparisons currently accepted in reporting methods.',
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const MinuteRangeSchema = z
  .object({
    endMinutesAgo: z
      .int32()
      .meta({
        description:
          'The inclusive end minute for the query as a number of minutes before now. Cannot be before `startMinutesAgo`. For example, `"endMinutesAgo": 15` specifies the report should include event data from prior to 15 minutes ago. If unspecified, `endMinutesAgo` is defaulted to 0. Standard Analytics properties can request any minute in the last 30 minutes of event data (`endMinutesAgo <= 29`), and 360 Analytics properties can request any minute in the last 60 minutes of event data (`endMinutesAgo <= 59`).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Assigns a name to this minute range. The dimension `dateRange` is valued to this name in a report response. If set, cannot begin with `date_range_` or `RESERVED_`. If not set, minute ranges are named by their zero based index in the request: `date_range_0`, `date_range_1`, etc.',
      })
      .exactOptional(),
    startMinutesAgo: z
      .int32()
      .meta({
        description:
          'The inclusive start minute for the query as a number of minutes before now. For example, `"startMinutesAgo": 29` specifies the report should include event data from 29 minutes ago and after. Cannot be after `endMinutesAgo`. If unspecified, `startMinutesAgo` is defaulted to 29. Standard Analytics properties can request up to the last 30 minutes of event data (`startMinutesAgo <= 29`), and 360 Analytics properties can request up to the last 60 minutes of event data (`startMinutesAgo <= 59`).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A contiguous set of minutes: `startMinutesAgo`, `startMinutesAgo + 1`, ..., `endMinutesAgo`. Requests are allowed up to 2 minute ranges.',
  })

export type MinuteRange = z.infer<typeof MinuteRangeSchema>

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
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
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
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const QueryAudienceExportRequestSchema = z
  .object({
    limit: z
      .string()
      .meta({
        description:
          "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
      })
      .exactOptional(),
    offset: z
      .string()
      .meta({
        description:
          'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to list users in an audience export.' })

export type QueryAudienceExportRequest = z.infer<typeof QueryAudienceExportRequestSchema>

export const V1betaAudienceDimensionValueSchema = z
  .object({
    value: z
      .string()
      .meta({ description: 'Value as a string if the dimension type is a string.' })
      .exactOptional(),
  })
  .meta({ description: 'The value of a dimension.' })

export type V1betaAudienceDimensionValue = z.infer<typeof V1betaAudienceDimensionValueSchema>

export const V1betaAudienceRowSchema = z
  .object({
    dimensionValues: z
      .array(V1betaAudienceDimensionValueSchema)
      .meta({
        description:
          'Each dimension value attribute for an audience user. One dimension value will be added for each dimension column requested.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dimension value attributes for the audience user row.' })

export type V1betaAudienceRow = z.infer<typeof V1betaAudienceRowSchema>

export const QueryAudienceExportResponseSchema = z
  .object({
    audienceExport: AudienceExportSchema.meta({
      description:
        'Configuration data about AudienceExport being queried. Returned to help interpret the audience rows in this response. For example, the dimensions in this AudienceExport correspond to the columns in the AudienceRows.',
    }).exactOptional(),
    audienceRows: z
      .array(V1betaAudienceRowSchema)
      .meta({
        description:
          "Rows for each user in an audience export. The number of rows in this response will be less than or equal to request's page size.",
      })
      .exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description:
          'The total number of rows in the AudienceExport result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of users in an audience export.' })

export type QueryAudienceExportResponse = z.infer<typeof QueryAudienceExportResponseSchema>

export const RunRealtimeReportRequestSchema = z
  .object({
    dimensionFilter: FilterExpressionSchema.meta({
      description: 'The filter clause of dimensions. Metrics cannot be used in this filter.',
    }).exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({ description: 'The dimensions requested and displayed.' })
      .exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value.",
      })
      .exactOptional(),
    metricAggregations: z
      .array(z.enum(['METRIC_AGGREGATION_UNSPECIFIED', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT']))
      .meta({
        description:
          'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
      })
      .exactOptional(),
    metricFilter: FilterExpressionSchema.meta({
      description:
        'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Dimensions cannot be used in this filter.',
    }).exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({ description: 'The metrics requested and displayed.' })
      .exactOptional(),
    minuteRanges: z
      .array(MinuteRangeSchema)
      .meta({
        description:
          'The minute ranges of event data to read. If unspecified, one minute range for the last 30 minutes will be used. If multiple minute ranges are requested, each response row will contain a zero based minute range index. If two minute ranges overlap, the event data for the overlapping minutes is included in the response rows for both minute ranges.',
      })
      .exactOptional(),
    orderBys: z
      .array(OrderBySchema)
      .meta({ description: 'Specifies how rows are ordered in the response.' })
      .exactOptional(),
    returnPropertyQuota: z
      .boolean()
      .meta({
        description:
          "Toggles whether to return the current state of this Analytics Property's Realtime quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request to generate a realtime report.' })

export type RunRealtimeReportRequest = z.infer<typeof RunRealtimeReportRequestSchema>

export const RunRealtimeReportResponseSchema = z
  .object({
    dimensionHeaders: z
      .array(DimensionHeaderSchema)
      .meta({
        description:
          'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runRealtimeReport". Useful to distinguish between response types in JSON.',
      })
      .exactOptional(),
    maximums: z
      .array(RowSchema)
      .meta({ description: 'If requested, the maximum values of metrics.' })
      .exactOptional(),
    metricHeaders: z
      .array(MetricHeaderSchema)
      .meta({
        description:
          'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      })
      .exactOptional(),
    minimums: z
      .array(RowSchema)
      .meta({ description: 'If requested, the minimum values of metrics.' })
      .exactOptional(),
    propertyQuota: PropertyQuotaSchema.meta({
      description: "This Analytics Property's Realtime quota state including this request.",
    }).exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description:
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response and the `limit` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows.',
      })
      .exactOptional(),
    rows: z
      .array(RowSchema)
      .meta({
        description: 'Rows of dimension value combinations and metric values in the report.',
      })
      .exactOptional(),
    totals: z
      .array(RowSchema)
      .meta({ description: 'If requested, the totaled values of metrics.' })
      .exactOptional(),
  })
  .meta({ description: 'The response realtime report table corresponding to a request.' })

export type RunRealtimeReportResponse = z.infer<typeof RunRealtimeReportResponseSchema>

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
  response: AudienceExportSchema,
})

export const postV1betaNameQueryHandler = defineHandler({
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
  json: QueryAudienceExportRequestSchema,
  response: QueryAudienceExportResponseSchema,
})

export const getV1betaParentAudienceExportsHandler = defineHandler({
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
  response: ListAudienceExportsResponseSchema,
})

export const postV1betaParentAudienceExportsHandler = defineHandler({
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
  json: AudienceExportSchema,
  response: OperationSchema,
})

export const postV1betaPropertyBatchRunPivotReportsHandler = defineHandler({
  param: z.object({ property: z.string() }),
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
  json: BatchRunPivotReportsRequestSchema,
  response: BatchRunPivotReportsResponseSchema,
})

export const postV1betaPropertyBatchRunReportsHandler = defineHandler({
  param: z.object({ property: z.string() }),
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
  json: BatchRunReportsRequestSchema,
  response: BatchRunReportsResponseSchema,
})

export const postV1betaPropertyCheckCompatibilityHandler = defineHandler({
  param: z.object({ property: z.string() }),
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
  json: CheckCompatibilityRequestSchema,
  response: CheckCompatibilityResponseSchema,
})

export const postV1betaPropertyRunPivotReportHandler = defineHandler({
  param: z.object({ property: z.string() }),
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
  json: RunPivotReportRequestSchema,
  response: RunPivotReportResponseSchema,
})

export const postV1betaPropertyRunRealtimeReportHandler = defineHandler({
  param: z.object({ property: z.string() }),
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
  json: RunRealtimeReportRequestSchema,
  response: RunRealtimeReportResponseSchema,
})

export const postV1betaPropertyRunReportHandler = defineHandler({
  param: z.object({ property: z.string() }),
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
  json: RunReportRequestSchema,
  response: RunReportResponseSchema,
})
