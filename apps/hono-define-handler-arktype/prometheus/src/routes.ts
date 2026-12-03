import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  errorType: type('string').describe('Type of error that occurred.'),
  error: type('string').describe('Human-readable error message.'),
  '+': 'reject',
}).describe('Error response.')

export type Error = typeof ErrorSchema.infer

export const LabelsSchema = type('unknown').describe('Label set represented as a key-value map.')

export type Labels = typeof LabelsSchema.infer

export const FloatSampleSchema = type({
  metric: LabelsSchema,
  value: type(type('number | string').array())
    .and(type('unknown[] == 2'))
    .describe('Timestamp and float value as [unixTimestamp, stringValue].'),
  '+': 'reject',
}).describe('A sample with a float value.')

export type FloatSample = typeof FloatSampleSchema.infer

export const HistogramValueSchema = type({
  count: type('string').describe('Total count of observations.'),
  sum: type('string').describe('Sum of all observed values.'),
  'buckets?': type(type('number | string').array())
    .array()
    .describe('Histogram buckets as [boundary_rule, lower, upper, count].'),
  '+': 'reject',
}).describe('Native histogram value representation.')

export type HistogramValue = typeof HistogramValueSchema.infer

export const HistogramSampleSchema = type({
  metric: LabelsSchema,
  histogram: type(type(type('number').or(HistogramValueSchema)).array())
    .and(type('unknown[] == 2'))
    .describe('Timestamp and histogram value as [unixTimestamp, histogramObject].'),
  '+': 'reject',
}).describe('A sample with a native histogram value.')

export type HistogramSample = typeof HistogramSampleSchema.infer

export const QueryStatsSchema = type({
  'timings?': type({
    'evalTotalTime?': type('number').describe('Total evaluation time in seconds.'),
    'resultSortTime?': type('number').describe('Time spent sorting results in seconds.'),
    'queryPreparationTime?': type('number').describe('Query preparation time in seconds.'),
    'innerEvalTime?': type('number').describe('Inner evaluation time in seconds.'),
    'execQueueTime?': type('number').describe('Execution queue wait time in seconds.'),
    'execTotalTime?': type('number').describe('Total execution time in seconds.'),
  }),
  'samples?': type({
    'totalQueryableSamples?': type('number.integer').describe(
      'Logical underlying sample consumption, including subqueries but excluding their materialized results. Overlapping windows can count the same sample repeatedly.',
    ),
    'peakSamples?': type('number.integer').describe('Peak number of samples in memory.'),
    'totalQueryableSamplesPerStep?': type(
      type('number[]')
        .and(type('unknown[] == 2'))
        .describe('Timestamp and sample count as [timestamp, count].'),
    )
      .array()
      .describe('Logical underlying sample consumption per step (only included with stats=all).'),
    'seriesTouched?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Number of series consumed during execution, summed across selectors. Repeated selectors can count the same series more than once.',
      ),
    'samplesRead?': type('number.integer').describe(
      'Evaluator input samples, counting only new points across overlapping range-vector windows. With query-cost enabled, includes all evaluated subquery steps; otherwise only consumed windows. Not physical storage I/O.',
    ),
    'samplesReadPerStep?': type(
      type('number[]')
        .and(type('unknown[] == 2'))
        .describe('Timestamp and sample count as [timestamp, count].'),
    )
      .array()
      .describe(
        'Samples read per step (only included with stats=all when per-step stats enabled).',
      ),
  }),
}).describe('Query execution statistics (included when the stats query parameter is provided).')

export type QueryStats = typeof QueryStatsSchema.infer

export const CostEstimateSchema = type({
  seriesTouched: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Estimated series reads, summed across explicit selectors. Shared series may be counted repeatedly; implicit info() reads are omitted with a warning.',
    ),
  samplesRead: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Storage input in sample units: one per float, weighted by in-memory size for native histograms.',
    ),
  '+': 'reject',
}).describe(
  'Estimated storage input. Values may overestimate or underestimate actual cost; warnings identify incomplete estimates.',
)

export type CostEstimate = typeof CostEstimateSchema.infer

export const ActualCostSchema = type({
  seriesTouched: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of series the query loaded, summed per selector. Series shared between selectors may be counted more than once, so this is an upper bound.',
    ),
  samplesRead: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Samples read by the evaluator in the engine's sample units; the same quantity as the samplesRead query statistic.",
    ),
  'peakSamples?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Highest number of samples held in memory at once. Omitted when zero.'),
  '+': 'reject',
}).describe('Actual resource cost measured while the query executed.')

export type ActualCost = typeof ActualCostSchema.infer

export const QueryCostComparisonSchema = type({
  estimated: CostEstimateSchema,
  actual: ActualCostSchema,
  '+': 'reject',
}).describe(
  'Estimated storage input paired with the actual cost measured during execution. The estimated cost has no peakSamples; the actual cost includes it. Requires the query-cost feature flag (--enable-feature=query-cost).',
)

export type QueryCostComparison = typeof QueryCostComparisonSchema.infer

export const FloatSeriesSchema = type({
  metric: LabelsSchema,
  values: type(type(type('number | string').array()).and(type('unknown[] == 2')))
    .array()
    .describe('Array of [timestamp, stringValue] pairs for float values.'),
  '+': 'reject',
}).describe('A time series with float values.')

export type FloatSeries = typeof FloatSeriesSchema.infer

export const HistogramSeriesSchema = type({
  metric: LabelsSchema,
  histograms: type(
    type(type(type('number').or(HistogramValueSchema)).array()).and(type('unknown[] == 2')),
  )
    .array()
    .describe('Array of [timestamp, histogramObject] pairs for histogram values.'),
  '+': 'reject',
}).describe('A time series with native histogram values.')

export type HistogramSeries = typeof HistogramSeriesSchema.infer

export const QueryDataSchema = type(
  type(
    type(
      type({
        resultType: "'vector'",
        result: type(type(FloatSampleSchema).or(HistogramSampleSchema))
          .array()
          .describe('Array of samples (either float or histogram).'),
        'stats?': QueryStatsSchema,
        'cost?': QueryCostComparisonSchema,
        '+': 'reject',
      }),
    ).or(
      type({
        resultType: "'matrix'",
        result: type(type(FloatSeriesSchema).or(HistogramSeriesSchema))
          .array()
          .describe('Array of time series (either float or histogram).'),
        'stats?': QueryStatsSchema,
        'cost?': QueryCostComparisonSchema,
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      resultType: "'scalar'",
      result: type(type('number | string').array())
        .and(type('unknown[] == 2'))
        .describe('Scalar value as [timestamp, stringValue].'),
      'stats?': QueryStatsSchema,
      'cost?': QueryCostComparisonSchema,
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      resultType: "'string'",
      result: type('string[]')
        .and(type('unknown[] == 2'))
        .describe('String value as [timestamp, stringValue].'),
      'stats?': QueryStatsSchema,
      'cost?': QueryCostComparisonSchema,
      '+': 'reject',
    }),
  )
  .describe("Query result data. The structure of 'result' depends on 'resultType'.")

export type QueryData = typeof QueryDataSchema.infer

export const QueryOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: QueryDataSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for instant query.')

export type QueryOutputBody = typeof QueryOutputBodySchema.infer

export const QueryRangeOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: QueryDataSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for range query.')

export type QueryRangeOutputBody = typeof QueryRangeOutputBodySchema.infer

export const QueryPostInputBodySchema = type({
  query: type('string').describe('Form field: The PromQL query to execute.'),
  'time?': type('string').describe(
    'Form field: The evaluation timestamp (optional, defaults to current time).',
  ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Form field: The maximum number of metrics to return.'),
  'timeout?': type('string').describe(
    'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
  ),
  'lookback_delta?': type('string').describe(
    'Form field: Override the lookback period for this query (optional).',
  ),
  'stats?': type('string').describe(
    "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
  ),
  'cost?': type('boolean').describe(
    'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
  ),
  'max_series?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
    ),
  'max_samples_read?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
    ),
  'max_query_duration?': type('string').describe(
    'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
  ),
  '+': 'reject',
}).describe('POST request body for instant query.')

export type QueryPostInputBody = typeof QueryPostInputBodySchema.infer

export const QueryRangePostInputBodySchema = type({
  query: type('string').describe('Form field: The query to execute.'),
  start: type('string').describe('Form field: The start time of the query.'),
  end: type('string').describe('Form field: The end time of the query.'),
  step: type('string').describe('Form field: The step size of the query.'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Form field: The maximum number of metrics to return.'),
  'timeout?': type('string').describe(
    'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
  ),
  'lookback_delta?': type('string').describe(
    'Form field: Override the lookback period for this query (optional).',
  ),
  'stats?': type('string').describe(
    "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
  ),
  'cost?': type('boolean').describe(
    'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
  ),
  'max_series?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
    ),
  'max_samples_read?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
    ),
  'max_query_duration?': type('string').describe(
    'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
  ),
  '+': 'reject',
}).describe('POST request body for range query.')

export type QueryRangePostInputBody = typeof QueryRangePostInputBodySchema.infer

export const QueryExemplarsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type('unknown').describe('Response data (structure varies by endpoint).'),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Generic response body.')

export type QueryExemplarsOutputBody = typeof QueryExemplarsOutputBodySchema.infer

export const QueryExemplarsPostInputBodySchema = type({
  query: type('string').describe('Form field: The query to execute.'),
  'start?': type('string').describe('Form field: The start time of the query.'),
  'end?': type('string').describe('Form field: The end time of the query.'),
  '+': 'reject',
}).describe('POST request body for exemplars query.')

export type QueryExemplarsPostInputBody = typeof QueryExemplarsPostInputBodySchema.infer

export const FormatQueryOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type('string').describe('Formatted query string.'),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for format query endpoint.')

export type FormatQueryOutputBody = typeof FormatQueryOutputBodySchema.infer

export const FormatQueryPostInputBodySchema = type({
  query: type('string').describe('Form field: The query to format.'),
  '+': 'reject',
}).describe('POST request body for format query.')

export type FormatQueryPostInputBody = typeof FormatQueryPostInputBodySchema.infer

export const ParseQueryOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type('unknown').describe('Response data (structure varies by endpoint).'),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Generic response body.')

export type ParseQueryOutputBody = typeof ParseQueryOutputBodySchema.infer

export const ParseQueryPostInputBodySchema = type({
  query: type('string').describe('Form field: The query to parse.'),
  '+': 'reject',
}).describe('POST request body for parse query.')

export type ParseQueryPostInputBody = typeof ParseQueryPostInputBodySchema.infer

export const QueryCostDataSchema = type({ estimate: CostEstimateSchema, '+': 'reject' }).describe(
  'Estimated cost of a query computed without executing it.',
)

export type QueryCostData = typeof QueryCostDataSchema.infer

export const QueryCostOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: QueryCostDataSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for query cost estimation.')

export type QueryCostOutputBody = typeof QueryCostOutputBodySchema.infer

export const QueryCostPostInputBodySchema = type({
  query: type('string').describe('Form field: The PromQL query to estimate.'),
  'time?': type('string').describe(
    'Form field: The evaluation timestamp (optional, defaults to current time).',
  ),
  'timeout?': type('string').describe(
    'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
  ),
  'lookback_delta?': type('string').describe(
    'Form field: Override the lookback period for this query (optional).',
  ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
    ),
  'stats?': type('string').describe(
    'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
  ),
  'cost?': type('boolean').describe(
    'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
  ),
  'max_series?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
    ),
  'max_samples_read?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
    ),
  'max_query_duration?': type('string').describe(
    'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
  ),
  '+': 'reject',
}).describe('POST request body for instant query cost estimation.')

export type QueryCostPostInputBody = typeof QueryCostPostInputBodySchema.infer

export const QueryRangeCostPostInputBodySchema = type({
  query: type('string').describe('Form field: The PromQL query to estimate.'),
  start: type('string').describe('Form field: The start time of the query.'),
  end: type('string').describe('Form field: The end time of the query.'),
  step: type('string').describe('Form field: The step size of the query.'),
  'timeout?': type('string').describe(
    'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
  ),
  'lookback_delta?': type('string').describe(
    'Form field: Override the lookback period for this query (optional).',
  ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
    ),
  'stats?': type('string').describe(
    'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
  ),
  'cost?': type('boolean').describe(
    'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
  ),
  'max_series?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
    ),
  'max_samples_read?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
    ),
  'max_query_duration?': type('string').describe(
    'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
  ),
  '+': 'reject',
}).describe('POST request body for range query cost estimation.')

export type QueryRangeCostPostInputBody = typeof QueryRangeCostPostInputBodySchema.infer

export const LabelsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: 'string[]',
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body with an array of strings.')

export type LabelsOutputBody = typeof LabelsOutputBodySchema.infer

export const LabelsPostInputBodySchema = type({
  'start?': type('string').describe('Form field: The start time of the query.'),
  'end?': type('string').describe('Form field: The end time of the query.'),
  'match[]?': type('string[]').describe(
    'Form field: Series selector argument that selects the series from which to read the label names.',
  ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Form field: The maximum number of label names to return.'),
  '+': 'reject',
}).describe('POST request body for labels query.')

export type LabelsPostInputBody = typeof LabelsPostInputBodySchema.infer

export const LabelValuesOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: 'string[]',
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body with an array of strings.')

export type LabelValuesOutputBody = typeof LabelValuesOutputBodySchema.infer

export const SearchMetricNamesPostInputBodySchema = type({
  'match[]?': type('string[]').describe(
    'Form field: Series selector argument used to scope metric discovery.',
  ),
  'search[]?': type('string[]').describe(
    'Form field: One or more search terms matched against metric names (OR logic).',
  ),
  'search_expr?': type('string').describe(
    'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
  ),
  'fuzz_threshold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
    ),
  'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
    'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
  ),
  'case_sensitive?': type('boolean').describe('Form field: Whether matching is case-sensitive.'),
  'sort_by?': type("'alpha' | 'score'").describe(
    'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
  ),
  'sort_dir?': type("'asc' | 'dsc'").describe(
    'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
  ),
  'include_score?': type('boolean').describe(
    'Form field: Include the relevance score in each result record.',
  ),
  'start?': type('string').describe('Form field: The start time of the query.'),
  'end?': type('string').describe('Form field: The end time of the query.'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Form field: The maximum number of results to return.'),
  'batch_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
    ),
  'cursor?': type('string').describe(
    'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
  ),
  'include_metadata?': type('boolean').describe(
    'Form field: Include metric metadata in each result.',
  ),
  '+': 'reject',
}).describe('POST request body for metric name search.')

export type SearchMetricNamesPostInputBody = typeof SearchMetricNamesPostInputBodySchema.infer

export const SearchLabelNamesPostInputBodySchema = type({
  'match[]?': type('string[]').describe(
    'Form field: Series selector argument used to scope label discovery.',
  ),
  'search[]?': type('string[]').describe(
    'Form field: One or more search terms matched against label names (OR logic).',
  ),
  'search_expr?': type('string').describe(
    'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
  ),
  'fuzz_threshold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
    ),
  'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
    'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
  ),
  'case_sensitive?': type('boolean').describe('Form field: Whether matching is case-sensitive.'),
  'sort_by?': type("'alpha' | 'score'").describe(
    'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
  ),
  'sort_dir?': type("'asc' | 'dsc'").describe(
    'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
  ),
  'include_score?': type('boolean').describe(
    'Form field: Include the relevance score in each result record.',
  ),
  'start?': type('string').describe('Form field: The start time of the query.'),
  'end?': type('string').describe('Form field: The end time of the query.'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Form field: The maximum number of results to return.'),
  'batch_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
    ),
  'cursor?': type('string').describe(
    'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
  ),
  '+': 'reject',
}).describe('POST request body for label name search.')

export type SearchLabelNamesPostInputBody = typeof SearchLabelNamesPostInputBodySchema.infer

export const SearchLabelValuesPostInputBodySchema = type({
  'label?': type('string').describe(
    'Form field: Label name whose values should be searched. Required unless cursor is set.',
  ),
  'match[]?': type('string[]').describe(
    'Form field: Series selector argument used to scope label value discovery.',
  ),
  'search[]?': type('string[]').describe(
    'Form field: One or more search terms matched against label values (OR logic).',
  ),
  'search_expr?': type('string').describe(
    'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
  ),
  'fuzz_threshold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
    ),
  'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
    'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
  ),
  'case_sensitive?': type('boolean').describe('Form field: Whether matching is case-sensitive.'),
  'sort_by?': type("'alpha' | 'score'").describe(
    'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
  ),
  'sort_dir?': type("'asc' | 'dsc'").describe(
    'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
  ),
  'include_score?': type('boolean').describe(
    'Form field: Include the relevance score in each result record.',
  ),
  'start?': type('string').describe('Form field: The start time of the query.'),
  'end?': type('string').describe('Form field: The end time of the query.'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Form field: The maximum number of results to return.'),
  'batch_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
    ),
  'cursor?': type('string').describe(
    'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
  ),
  '+': 'reject',
}).describe('POST request body for label value search.')

export type SearchLabelValuesPostInputBody = typeof SearchLabelValuesPostInputBodySchema.infer

export const SeriesOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type(LabelsSchema).array(),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body with an array of label sets.')

export type SeriesOutputBody = typeof SeriesOutputBodySchema.infer

export const SeriesPostInputBodySchema = type({
  'start?': type('string').describe('Form field: The start time of the query.'),
  'end?': type('string').describe('Form field: The end time of the query.'),
  'match[]': type('string[]').describe(
    'Form field: Series selector argument that selects the series to return.',
  ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Form field: The maximum number of series to return.'),
  '+': 'reject',
}).describe('POST request body for series query.')

export type SeriesPostInputBody = typeof SeriesPostInputBodySchema.infer

export const MetadataSchema = type({
  type: type('string').describe('Metric type (counter, gauge, histogram, summary, or untyped).'),
  unit: type('string').describe('Unit of the metric.'),
  help: type('string').describe('Help text describing the metric.'),
  '+': 'reject',
}).describe('Metric metadata.')

export type Metadata = typeof MetadataSchema.infer

export const MetadataOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type({ '[string]': type(MetadataSchema).array() }),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for metadata endpoint.')

export type MetadataOutputBody = typeof MetadataOutputBodySchema.infer

export const MetricMetadataSchema = type({
  target: LabelsSchema,
  'metric?': type('string').describe('Metric name.'),
  type: type('string').describe('Metric type (counter, gauge, histogram, summary, or untyped).'),
  help: type('string').describe('Help text describing the metric.'),
  unit: type('string').describe('Unit of the metric.'),
  '+': 'reject',
}).describe('Target metric metadata.')

export type MetricMetadata = typeof MetricMetadataSchema.infer

export const TargetSchema = type({
  discoveredLabels: LabelsSchema,
  labels: LabelsSchema,
  scrapePool: type('string').describe('Name of the scrape pool.'),
  scrapeUrl: type('string').describe('URL of the target.'),
  globalUrl: type('string').describe('Global URL of the target.'),
  lastError: type('string').describe('Last error message from scraping.'),
  lastScrape: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last scrape.'),
  lastScrapeDuration: type('number').describe('Duration of the last scrape in seconds.'),
  health: type('string').describe('Health status of the target (up, down, or unknown).'),
  scrapeInterval: type('string').describe('Scrape interval for this target.'),
  scrapeTimeout: type('string').describe('Scrape timeout for this target.'),
  '+': 'reject',
}).describe('Scrape target information.')

export type Target = typeof TargetSchema.infer

export const DroppedTargetSchema = type({
  discoveredLabels: LabelsSchema,
  scrapePool: type('string').describe('Name of the scrape pool.'),
  '+': 'reject',
}).describe('Dropped target information.')

export type DroppedTarget = typeof DroppedTargetSchema.infer

export const TargetDiscoverySchema = type({
  activeTargets: type(TargetSchema).array(),
  droppedTargets: type(DroppedTargetSchema).array(),
  droppedTargetCounts: type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  '+': 'reject',
}).describe('Target discovery information including active and dropped targets.')

export type TargetDiscovery = typeof TargetDiscoverySchema.infer

export const TargetsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: TargetDiscoverySchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for targets endpoint.')

export type TargetsOutputBody = typeof TargetsOutputBodySchema.infer

export const TargetMetadataOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type(MetricMetadataSchema).array(),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body with an array of metric metadata.')

export type TargetMetadataOutputBody = typeof TargetMetadataOutputBodySchema.infer

export const ScrapePoolsDiscoverySchema = type({ scrapePools: 'string[]', '+': 'reject' }).describe(
  'List of all configured scrape pools.',
)

export type ScrapePoolsDiscovery = typeof ScrapePoolsDiscoverySchema.infer

export const ScrapePoolsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: ScrapePoolsDiscoverySchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for scrape pools endpoint.')

export type ScrapePoolsOutputBody = typeof ScrapePoolsOutputBodySchema.infer

export const ScrapePoolConfigDataSchema = type({
  yaml: type('string').describe('Effective scrape pool configuration in YAML format.'),
  '+': 'reject',
}).describe('Effective configuration for a scrape pool.')

export type ScrapePoolConfigData = typeof ScrapePoolConfigDataSchema.infer

export const ScrapePoolConfigOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: ScrapePoolConfigDataSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for scrape pool config endpoint.')

export type ScrapePoolConfigOutputBody = typeof ScrapePoolConfigOutputBodySchema.infer

export const ConfigSchema = type({
  'source_labels?': type('string[]').describe('Source labels for relabeling.'),
  'separator?': type('string').describe('Separator for source label values.'),
  'regex?': type('string').describe('Regular expression for matching.'),
  'modulus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Modulus for hash-based relabeling.'),
  'target_label?': type('string').describe('Target label name.'),
  'replacement?': type('string').describe('Replacement value.'),
  'action?': type('string').describe('Relabel action.'),
  '+': 'reject',
}).describe('Relabel configuration.')

export type Config = typeof ConfigSchema.infer

export const RelabelStepSchema = type({
  rule: ConfigSchema,
  output: LabelsSchema,
  keep: 'boolean',
  '+': 'reject',
}).describe('Relabel step showing the rule, output, and whether the target was kept.')

export type RelabelStep = typeof RelabelStepSchema.infer

export const RelabelStepsResponseSchema = type({
  steps: type(RelabelStepSchema).array(),
  '+': 'reject',
}).describe('Relabeling steps response.')

export type RelabelStepsResponse = typeof RelabelStepsResponseSchema.infer

export const TargetRelabelStepsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: RelabelStepsResponseSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for target relabel steps endpoint.')

export type TargetRelabelStepsOutputBody = typeof TargetRelabelStepsOutputBodySchema.infer

export const RuleGroupSchema = type({
  name: type('string').describe('Name of the rule group.'),
  file: type('string').describe('File containing the rule group.'),
  rules: type(type({}).describe('Rule definition.')).array().describe('Rules in this group.'),
  interval: type('number').describe('Evaluation interval in seconds.'),
  limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of alerts for this group.'),
  evaluationTime: type('number').describe('Time taken to evaluate the group in seconds.'),
  lastEvaluation: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last evaluation.'),
  '+': 'reject',
}).describe('Rule group information.')

export type RuleGroup = typeof RuleGroupSchema.infer

export const RuleDiscoverySchema = type({
  groups: type(RuleGroupSchema).array(),
  'groupNextToken?': type('string').describe('Pagination token for the next page of groups.'),
  '+': 'reject',
}).describe('Rule discovery information containing all rule groups.')

export type RuleDiscovery = typeof RuleDiscoverySchema.infer

export const RulesOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: RuleDiscoverySchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for rules endpoint.')

export type RulesOutputBody = typeof RulesOutputBodySchema.infer

export const AlertSchema = type({
  labels: LabelsSchema,
  annotations: LabelsSchema,
  state: type('string').describe('State of the alert (pending, firing, or inactive).'),
  value: type('string').describe('Value of the alert expression.'),
  'activeAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the alert became active.'),
  'keepFiringSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp since the alert has been kept firing.'),
  '+': 'reject',
}).describe('Alert information.')

export type Alert = typeof AlertSchema.infer

export const AlertDiscoverySchema = type({
  alerts: type(AlertSchema).array(),
  '+': 'reject',
}).describe('Alert discovery information containing all active alerts.')

export type AlertDiscovery = typeof AlertDiscoverySchema.infer

export const AlertsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: AlertDiscoverySchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for alerts endpoint.')

export type AlertsOutputBody = typeof AlertsOutputBodySchema.infer

export const AlertmanagerTargetSchema = type({
  url: type('string').describe('URL of the Alertmanager instance.'),
  '+': 'reject',
}).describe('Alertmanager target information.')

export type AlertmanagerTarget = typeof AlertmanagerTargetSchema.infer

export const AlertmanagerDiscoverySchema = type({
  activeAlertmanagers: type(AlertmanagerTargetSchema).array(),
  droppedAlertmanagers: type(AlertmanagerTargetSchema).array(),
  '+': 'reject',
}).describe('Alertmanager discovery information including active and dropped instances.')

export type AlertmanagerDiscovery = typeof AlertmanagerDiscoverySchema.infer

export const AlertmanagersOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: AlertmanagerDiscoverySchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for alertmanagers endpoint.')

export type AlertmanagersOutputBody = typeof AlertmanagersOutputBodySchema.infer

export const StatusConfigDataSchema = type({
  yaml: type('string').describe('Prometheus configuration in YAML format.'),
  '+': 'reject',
}).describe('Prometheus configuration.')

export type StatusConfigData = typeof StatusConfigDataSchema.infer

export const StatusConfigOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: StatusConfigDataSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for status config endpoint.')

export type StatusConfigOutputBody = typeof StatusConfigOutputBodySchema.infer

export const RuntimeInfoSchema = type({
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  CWD: 'string',
  hostname: 'string',
  serverTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  reloadConfigSuccess: 'boolean',
  lastConfigTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  corruptionCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  goroutineCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  GOMAXPROCS: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  GOMEMLIMIT: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  GOGC: 'string',
  GODEBUG: 'string',
  storageRetention: 'string',
  '+': 'reject',
}).describe('Prometheus runtime information.')

export type RuntimeInfo = typeof RuntimeInfoSchema.infer

export const StatusRuntimeInfoOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: RuntimeInfoSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for status runtime info endpoint.')

export type StatusRuntimeInfoOutputBody = typeof StatusRuntimeInfoOutputBodySchema.infer

export const PrometheusVersionSchema = type({
  version: 'string',
  revision: 'string',
  branch: 'string',
  buildUser: 'string',
  buildDate: 'string',
  goVersion: 'string',
  '+': 'reject',
}).describe('Prometheus version information.')

export type PrometheusVersion = typeof PrometheusVersionSchema.infer

export const StatusBuildInfoOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: PrometheusVersionSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for status build info endpoint.')

export type StatusBuildInfoOutputBody = typeof StatusBuildInfoOutputBodySchema.infer

export const StatusFlagsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type({ '[string]': 'string' }),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for status flags endpoint.')

export type StatusFlagsOutputBody = typeof StatusFlagsOutputBodySchema.infer

export const HeadStatsSchema = type({
  numSeries: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  numLabelPairs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  chunkCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  minTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  maxTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe('TSDB head statistics.')

export type HeadStats = typeof HeadStatsSchema.infer

export const TSDBStatSchema = type({
  name: 'string',
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe('TSDB statistic.')

export type TSDBStat = typeof TSDBStatSchema.infer

export const TSDBStatusSchema = type({
  headStats: HeadStatsSchema,
  seriesCountByMetricName: type(TSDBStatSchema).array(),
  labelValueCountByLabelName: type(TSDBStatSchema).array(),
  memoryInBytesByLabelName: type(TSDBStatSchema).array(),
  seriesCountByLabelValuePair: type(TSDBStatSchema).array(),
  '+': 'reject',
}).describe('TSDB status information.')

export type TSDBStatus = typeof TSDBStatusSchema.infer

export const StatusTSDBOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: TSDBStatusSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for status TSDB endpoint.')

export type StatusTSDBOutputBody = typeof StatusTSDBOutputBodySchema.infer

export const BlockDescSchema = type({
  ulid: 'string',
  minTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  maxTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe('Block descriptor.')

export type BlockDesc = typeof BlockDescSchema.infer

export const BlockStatsSchema = type({
  'numSamples?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'numSeries?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'numChunks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'numTombstones?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'numFloatSamples?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'numHistogramSamples?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe('Block statistics.')

export type BlockStats = typeof BlockStatsSchema.infer

export const BlockMetaCompactionSchema = type({
  level: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sources?': 'string[]',
  'parents?': type(BlockDescSchema).array(),
  'failed?': 'boolean',
  'deletable?': 'boolean',
  'hints?': 'string[]',
  '+': 'reject',
}).describe('Block compaction metadata.')

export type BlockMetaCompaction = typeof BlockMetaCompactionSchema.infer

export const BlockMetaSchema = type({
  ulid: 'string',
  minTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  maxTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stats?': BlockStatsSchema,
  compaction: BlockMetaCompactionSchema,
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe('Block metadata.')

export type BlockMeta = typeof BlockMetaSchema.infer

export const StatusTSDBBlocksDataSchema = type({
  blocks: type(BlockMetaSchema).array(),
  '+': 'reject',
}).describe('TSDB blocks information.')

export type StatusTSDBBlocksData = typeof StatusTSDBBlocksDataSchema.infer

export const StatusTSDBBlocksOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: StatusTSDBBlocksDataSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for status TSDB blocks endpoint.')

export type StatusTSDBBlocksOutputBody = typeof StatusTSDBBlocksOutputBodySchema.infer

export const StatusWALReplayDataSchema = type({
  min: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  max: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  current: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe('WAL replay status.')

export type StatusWALReplayData = typeof StatusWALReplayDataSchema.infer

export const StatusWALReplayOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: StatusWALReplayDataSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for status WAL replay endpoint.')

export type StatusWALReplayOutputBody = typeof StatusWALReplayOutputBodySchema.infer

export const StatusSelfMetricsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type('unknown').describe('Response data (structure varies by endpoint).'),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Generic response body.')

export type StatusSelfMetricsOutputBody = typeof StatusSelfMetricsOutputBodySchema.infer

export const DeleteSeriesOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body containing only status.')

export type DeleteSeriesOutputBody = typeof DeleteSeriesOutputBodySchema.infer

export const CleanTombstonesOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body containing only status.')

export type CleanTombstonesOutputBody = typeof CleanTombstonesOutputBodySchema.infer

export const DataStructSchema = type({ name: 'string', '+': 'reject' }).describe(
  'Generic data structure with a name field.',
)

export type DataStruct = typeof DataStructSchema.infer

export const SnapshotOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: DataStructSchema,
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body for snapshot endpoint.')

export type SnapshotOutputBody = typeof SnapshotOutputBodySchema.infer

export const NotificationSchema = type({
  text: 'string',
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  active: 'boolean',
  '+': 'reject',
}).describe('Server notification.')

export type Notification = typeof NotificationSchema.infer

export const NotificationsOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type(NotificationSchema).array(),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Response body with an array of notifications.')

export type NotificationsOutputBody = typeof NotificationsOutputBodySchema.infer

export const FeaturesOutputBodySchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  data: type('unknown').describe('Response data (structure varies by endpoint).'),
  'warnings?': type('string[]').describe(
    'Only set if there were warnings while executing the request. There will still be data in the data field.',
  ),
  'infos?': type('string[]').describe(
    'Only set if there were info-level annotations while executing the request.',
  ),
  '+': 'reject',
}).describe('Generic response body.')

export type FeaturesOutputBody = typeof FeaturesOutputBodySchema.infer

export const getQueryHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      query: 'string',
      'timeout?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'lookback_delta?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'stats?': 'string',
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_query_duration?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
    })['~standard'],
  },
  response: { '~standard': QueryOutputBodySchema['~standard'] },
})

export const postQueryHandler = defineHandler({
  form: {
    '~standard': type({
      query: type('string').describe('Form field: The PromQL query to execute.'),
      'time?': type('string').describe(
        'Form field: The evaluation timestamp (optional, defaults to current time).',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Form field: The maximum number of metrics to return.'),
      'timeout?': type('string').describe(
        'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      ),
      'lookback_delta?': type('string').describe(
        'Form field: Override the lookback period for this query (optional).',
      ),
      'stats?': type('string').describe(
        "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
      ),
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
        ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        ),
      'max_query_duration?': type('string').describe(
        'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      ),
      '+': 'reject',
    }).describe('POST request body for instant query.')['~standard'],
  },
  response: { '~standard': QueryOutputBodySchema['~standard'] },
})

export const getQueryRangeHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      start: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      end: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      step: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      query: 'string',
      'timeout?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'lookback_delta?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'stats?': 'string',
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_query_duration?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
    })['~standard'],
  },
  response: { '~standard': QueryRangeOutputBodySchema['~standard'] },
})

export const postQueryRangeHandler = defineHandler({
  form: {
    '~standard': type({
      query: type('string').describe('Form field: The query to execute.'),
      start: type('string').describe('Form field: The start time of the query.'),
      end: type('string').describe('Form field: The end time of the query.'),
      step: type('string').describe('Form field: The step size of the query.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Form field: The maximum number of metrics to return.'),
      'timeout?': type('string').describe(
        'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      ),
      'lookback_delta?': type('string').describe(
        'Form field: Override the lookback period for this query (optional).',
      ),
      'stats?': type('string').describe(
        "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
      ),
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
        ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        ),
      'max_query_duration?': type('string').describe(
        'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      ),
      '+': 'reject',
    }).describe('POST request body for range query.')['~standard'],
  },
  response: { '~standard': QueryRangeOutputBodySchema['~standard'] },
})

export const getQueryCostHandler = defineHandler({
  query: {
    '~standard': type({
      'time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      query: 'string',
      'timeout?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'lookback_delta?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'stats?': 'string',
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_query_duration?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
    })['~standard'],
  },
  response: { '~standard': QueryCostOutputBodySchema['~standard'] },
})

export const postQueryCostHandler = defineHandler({
  form: {
    '~standard': type({
      query: type('string').describe('Form field: The PromQL query to estimate.'),
      'time?': type('string').describe(
        'Form field: The evaluation timestamp (optional, defaults to current time).',
      ),
      'timeout?': type('string').describe(
        'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      ),
      'lookback_delta?': type('string').describe(
        'Form field: Override the lookback period for this query (optional).',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
        ),
      'stats?': type('string').describe(
        'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
      ),
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
        ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        ),
      'max_query_duration?': type('string').describe(
        'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      ),
      '+': 'reject',
    }).describe('POST request body for instant query cost estimation.')['~standard'],
  },
  response: { '~standard': QueryCostOutputBodySchema['~standard'] },
})

export const getQueryRangeCostHandler = defineHandler({
  query: {
    '~standard': type({
      start: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      end: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      step: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      query: 'string',
      'timeout?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'lookback_delta?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'stats?': 'string',
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max_query_duration?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ).describe(
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            ),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('Fractional number of seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Duration in human-readable or numeric format.'),
    })['~standard'],
  },
  response: { '~standard': QueryCostOutputBodySchema['~standard'] },
})

export const postQueryRangeCostHandler = defineHandler({
  form: {
    '~standard': type({
      query: type('string').describe('Form field: The PromQL query to estimate.'),
      start: type('string').describe('Form field: The start time of the query.'),
      end: type('string').describe('Form field: The end time of the query.'),
      step: type('string').describe('Form field: The step size of the query.'),
      'timeout?': type('string').describe(
        'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      ),
      'lookback_delta?': type('string').describe(
        'Form field: Override the lookback period for this query (optional).',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
        ),
      'stats?': type('string').describe(
        'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
      ),
      'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
        ),
      'max_series?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        ),
      'max_samples_read?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        ),
      'max_query_duration?': type('string').describe(
        'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      ),
      '+': 'reject',
    }).describe('POST request body for range query cost estimation.')['~standard'],
  },
  response: { '~standard': QueryCostOutputBodySchema['~standard'] },
})

export const getQueryExemplarsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      query: 'string',
    })['~standard'],
  },
  response: { '~standard': QueryExemplarsOutputBodySchema['~standard'] },
})

export const postQueryExemplarsHandler = defineHandler({
  form: { '~standard': QueryExemplarsPostInputBodySchema['~standard'] },
  response: { '~standard': QueryExemplarsOutputBodySchema['~standard'] },
})

export const getFormatQueryHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': FormatQueryOutputBodySchema['~standard'] },
})

export const postFormatQueryHandler = defineHandler({
  form: { '~standard': FormatQueryPostInputBodySchema['~standard'] },
  response: { '~standard': FormatQueryOutputBodySchema['~standard'] },
})

export const getParseQueryHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': ParseQueryOutputBodySchema['~standard'] },
})

export const postParseQueryHandler = defineHandler({
  form: { '~standard': ParseQueryPostInputBodySchema['~standard'] },
  response: { '~standard': ParseQueryOutputBodySchema['~standard'] },
})

export const getLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': LabelsOutputBodySchema['~standard'] },
})

export const postLabelsHandler = defineHandler({
  form: {
    '~standard': type({
      'start?': type('string').describe('Form field: The start time of the query.'),
      'end?': type('string').describe('Form field: The end time of the query.'),
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Form field: Series selector argument that selects the series from which to read the label names.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Form field: The maximum number of label names to return.'),
      '+': 'reject',
    }).describe('POST request body for labels query.')['~standard'],
  },
  response: { '~standard': LabelsOutputBodySchema['~standard'] },
})

export const getLabelNameValuesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': LabelValuesOutputBodySchema['~standard'] },
})

export const getSearchMetricNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search_expr?': 'string',
      'fuzz_threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fuzz_alg?': "'subsequence' | 'jarowinkler'",
      'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': "'alpha' | 'score'",
      'sort_dir?': "'asc' | 'dsc'",
      'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string',
      'include_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'batch_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const postSearchMetricNamesHandler = defineHandler({
  form: {
    '~standard': type({
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Form field: Series selector argument used to scope metric discovery.'),
      'search[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Form field: One or more search terms matched against metric names (OR logic).'),
      'search_expr?': type('string').describe(
        'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
      ),
      'fuzz_threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        ),
      'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
        'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
      ),
      'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Form field: Whether matching is case-sensitive.'),
      'sort_by?': type("'alpha' | 'score'").describe(
        'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
      ),
      'sort_dir?': type("'asc' | 'dsc'").describe(
        'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
      ),
      'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Form field: Include the relevance score in each result record.'),
      'start?': type('string').describe('Form field: The start time of the query.'),
      'end?': type('string').describe('Form field: The end time of the query.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Form field: The maximum number of results to return.'),
      'batch_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe(
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        ),
      'cursor?': type('string').describe(
        'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      ),
      'include_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Form field: Include metric metadata in each result.'),
      '+': 'reject',
    }).describe('POST request body for metric name search.')['~standard'],
  },
})

export const getSearchLabelNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search_expr?': 'string',
      'fuzz_threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fuzz_alg?': "'subsequence' | 'jarowinkler'",
      'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': "'alpha' | 'score'",
      'sort_dir?': "'asc' | 'dsc'",
      'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string',
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'batch_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const postSearchLabelNamesHandler = defineHandler({
  form: {
    '~standard': type({
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Form field: Series selector argument used to scope label discovery.'),
      'search[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Form field: One or more search terms matched against label names (OR logic).'),
      'search_expr?': type('string').describe(
        'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
      ),
      'fuzz_threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        ),
      'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
        'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
      ),
      'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Form field: Whether matching is case-sensitive.'),
      'sort_by?': type("'alpha' | 'score'").describe(
        'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
      ),
      'sort_dir?': type("'asc' | 'dsc'").describe(
        'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
      ),
      'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Form field: Include the relevance score in each result record.'),
      'start?': type('string').describe('Form field: The start time of the query.'),
      'end?': type('string').describe('Form field: The end time of the query.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Form field: The maximum number of results to return.'),
      'batch_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe(
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        ),
      'cursor?': type('string').describe(
        'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      ),
      '+': 'reject',
    }).describe('POST request body for label name search.')['~standard'],
  },
})

export const getSearchLabelValuesHandler = defineHandler({
  query: {
    '~standard': type({
      'label?': 'string',
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search_expr?': 'string',
      'fuzz_threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fuzz_alg?': "'subsequence' | 'jarowinkler'",
      'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': "'alpha' | 'score'",
      'sort_dir?': "'asc' | 'dsc'",
      'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string',
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'batch_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const postSearchLabelValuesHandler = defineHandler({
  form: {
    '~standard': type({
      'label?': type('string').describe(
        'Form field: Label name whose values should be searched. Required unless cursor is set.',
      ),
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Form field: Series selector argument used to scope label value discovery.'),
      'search[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Form field: One or more search terms matched against label values (OR logic).'),
      'search_expr?': type('string').describe(
        'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
      ),
      'fuzz_threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        ),
      'fuzz_alg?': type("'subsequence' | 'jarowinkler'").describe(
        'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
      ),
      'case_sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Form field: Whether matching is case-sensitive.'),
      'sort_by?': type("'alpha' | 'score'").describe(
        'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
      ),
      'sort_dir?': type("'asc' | 'dsc'").describe(
        'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
      ),
      'include_score?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Form field: Include the relevance score in each result record.'),
      'start?': type('string').describe('Form field: The start time of the query.'),
      'end?': type('string').describe('Form field: The end time of the query.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Form field: The maximum number of results to return.'),
      'batch_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe(
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        ),
      'cursor?': type('string').describe(
        'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      ),
      '+': 'reject',
    }).describe('POST request body for label value search.')['~standard'],
  },
})

export const getSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'match[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SeriesOutputBodySchema['~standard'] },
})

export const postSeriesHandler = defineHandler({
  form: {
    '~standard': type({
      'start?': type('string').describe('Form field: The start time of the query.'),
      'end?': type('string').describe('Form field: The end time of the query.'),
      'match[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Form field: Series selector argument that selects the series to return.'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Form field: The maximum number of series to return.'),
      '+': 'reject',
    }).describe('POST request body for series query.')['~standard'],
  },
  response: { '~standard': SeriesOutputBodySchema['~standard'] },
})

export const getMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit_per_metric?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'metric?': 'string',
    })['~standard'],
  },
  response: { '~standard': MetadataOutputBodySchema['~standard'] },
})

export const getScrapePoolsHandler = defineHandler({
  response: { '~standard': ScrapePoolsOutputBodySchema['~standard'] },
})

export const getScrapePoolsConfigHandler = defineHandler({
  query: { '~standard': type({ scrapePool: 'string' })['~standard'] },
  response: { '~standard': ScrapePoolConfigOutputBodySchema['~standard'] },
})

export const getTargetsHandler = defineHandler({
  query: { '~standard': type({ 'scrapePool?': 'string', 'state?': 'string' })['~standard'] },
  response: { '~standard': TargetsOutputBodySchema['~standard'] },
})

export const getTargetsMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'match_target?': 'string',
      'metric?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': TargetMetadataOutputBodySchema['~standard'] },
})

export const getTargetsRelabelStepsHandler = defineHandler({
  query: { '~standard': type({ scrapePool: 'string', labels: 'string' })['~standard'] },
  response: { '~standard': TargetRelabelStepsOutputBodySchema['~standard'] },
})

export const getRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': 'string',
      'rule_name[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'rule_group[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'file[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude_alerts?': 'string',
      'group_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'group_next_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': RulesOutputBodySchema['~standard'] },
})

export const getAlertsHandler = defineHandler({
  response: { '~standard': AlertsOutputBodySchema['~standard'] },
})

export const getAlertmanagersHandler = defineHandler({
  response: { '~standard': AlertmanagersOutputBodySchema['~standard'] },
})

export const getStatusConfigHandler = defineHandler({
  response: { '~standard': StatusConfigOutputBodySchema['~standard'] },
})

export const getStatusRuntimeinfoHandler = defineHandler({
  response: { '~standard': StatusRuntimeInfoOutputBodySchema['~standard'] },
})

export const getStatusBuildinfoHandler = defineHandler({
  response: { '~standard': StatusBuildInfoOutputBodySchema['~standard'] },
})

export const getStatusFlagsHandler = defineHandler({
  response: { '~standard': StatusFlagsOutputBodySchema['~standard'] },
})

export const getStatusTsdbHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': StatusTSDBOutputBodySchema['~standard'] },
})

export const getStatusTsdbBlocksHandler = defineHandler({
  response: { '~standard': StatusTSDBBlocksOutputBodySchema['~standard'] },
})

export const getStatusWalreplayHandler = defineHandler({
  response: { '~standard': StatusWALReplayOutputBodySchema['~standard'] },
})

export const getStatusSelfMetricsHandler = defineHandler({
  query: { '~standard': type({ 'metric_name_pattern?': 'string' })['~standard'] },
  response: { '~standard': StatusSelfMetricsOutputBodySchema['~standard'] },
})

export const putAdminTsdbDeleteSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'match[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
    })['~standard'],
  },
  response: { '~standard': DeleteSeriesOutputBodySchema['~standard'] },
})

export const postAdminTsdbDeleteSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'match[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
    })['~standard'],
  },
  response: { '~standard': DeleteSeriesOutputBodySchema['~standard'] },
})

export const putAdminTsdbCleanTombstonesHandler = defineHandler({
  response: { '~standard': CleanTombstonesOutputBodySchema['~standard'] },
})

export const postAdminTsdbCleanTombstonesHandler = defineHandler({
  response: { '~standard': CleanTombstonesOutputBodySchema['~standard'] },
})

export const putAdminTsdbSnapshotHandler = defineHandler({
  query: { '~standard': type({ 'skip_head?': 'string' })['~standard'] },
  response: { '~standard': SnapshotOutputBodySchema['~standard'] },
})

export const postAdminTsdbSnapshotHandler = defineHandler({
  query: { '~standard': type({ 'skip_head?': 'string' })['~standard'] },
  response: { '~standard': SnapshotOutputBodySchema['~standard'] },
})

export const postReadHandler = defineHandler({})

export const postWriteHandler = defineHandler({})

export const postOtlpV1MetricsHandler = defineHandler({})

export const getNotificationsHandler = defineHandler({
  response: { '~standard': NotificationsOutputBodySchema['~standard'] },
})

export const getFeaturesHandler = defineHandler({
  response: { '~standard': FeaturesOutputBodySchema['~standard'] },
})
