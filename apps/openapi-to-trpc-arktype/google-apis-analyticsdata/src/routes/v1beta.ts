import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AudienceExportSchema,
  BatchRunPivotReportsResponseSchema,
  BatchRunReportsResponseSchema,
  CheckCompatibilityResponseSchema,
  CohortSpecSchema,
  DateRangeSchema,
  DimensionSchema,
  FilterExpressionSchema,
  ListAudienceExportsResponseSchema,
  MetricSchema,
  MinuteRangeSchema,
  OperationSchema,
  OrderBySchema,
  PivotSchema,
  QueryAudienceExportResponseSchema,
  RunPivotReportRequestSchema,
  RunPivotReportResponseSchema,
  RunRealtimeReportResponseSchema,
  RunReportRequestSchema,
  RunReportResponseSchema,
  V1betaAudienceDimensionSchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(AudienceExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameQuery: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'limit?': type('string').describe(
          "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
        ),
        'offset?': type('string').describe(
          'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
      }),
    )
    .output(QueryAudienceExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentAudienceExports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAudienceExportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentAudienceExports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyBatchRunPivotReports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        property: 'string',
        'requests?': type(RunPivotReportRequestSchema)
          .array()
          .describe(
            'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
          ),
      }),
    )
    .output(BatchRunPivotReportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyBatchRunReports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        property: 'string',
        'requests?': type(RunReportRequestSchema)
          .array()
          .describe(
            'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
          ),
      }),
    )
    .output(BatchRunReportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyCheckCompatibility: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        property: 'string',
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
      }),
    )
    .output(CheckCompatibilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyRunPivotReport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        property: 'string',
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
        'returnPropertyQuota?': type('boolean').describe(
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
        ),
      }),
    )
    .output(RunPivotReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyRunRealtimeReport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        property: 'string',
        'dimensionFilter?': FilterExpressionSchema.describe(
          'The filter clause of dimensions. Metrics cannot be used in this filter.',
        ),
        'dimensions?': type(DimensionSchema)
          .array()
          .describe('The dimensions requested and displayed.'),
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
      }),
    )
    .output(RunRealtimeReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyRunReport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        property: 'string',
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
        'dimensions?': type(DimensionSchema)
          .array()
          .describe('The dimensions requested and displayed.'),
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
        'returnPropertyQuota?': type('boolean').describe(
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
        ),
      }),
    )
    .output(RunReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
