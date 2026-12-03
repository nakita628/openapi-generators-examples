import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({
  status: type("'success' | 'error'").describe('Response status.'),
  errorType: type('string').describe('Type of error that occurred.'),
  error: type('string').describe('Human-readable error message.'),
  '+': 'reject',
})
  .describe('Error response.')
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const LabelsSchema = type('unknown')
  .describe('Label set represented as a key-value map.')
  .configure({ ref: 'Labels' })

export type Labels = typeof LabelsSchema.infer

export const FloatSampleSchema = type({
  metric: LabelsSchema,
  value: type(type('number | string').array())
    .and(type('unknown[] == 2'))
    .describe('Timestamp and float value as [unixTimestamp, stringValue].'),
  '+': 'reject',
})
  .describe('A sample with a float value.')
  .configure({ ref: 'FloatSample' })

export type FloatSample = typeof FloatSampleSchema.infer

export const HistogramValueSchema = type({
  count: type('string').describe('Total count of observations.'),
  sum: type('string').describe('Sum of all observed values.'),
  'buckets?': type(type('number | string').array())
    .array()
    .describe('Histogram buckets as [boundary_rule, lower, upper, count].'),
  '+': 'reject',
})
  .describe('Native histogram value representation.')
  .configure({ ref: 'HistogramValue' })

export type HistogramValue = typeof HistogramValueSchema.infer

export const HistogramSampleSchema = type({
  metric: LabelsSchema,
  histogram: type(type(type('number').or(HistogramValueSchema)).array())
    .and(type('unknown[] == 2'))
    .describe('Timestamp and histogram value as [unixTimestamp, histogramObject].'),
  '+': 'reject',
})
  .describe('A sample with a native histogram value.')
  .configure({ ref: 'HistogramSample' })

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
})
  .describe('Query execution statistics (included when the stats query parameter is provided).')
  .configure({ ref: 'QueryStats' })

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
})
  .describe(
    'Estimated storage input. Values may overestimate or underestimate actual cost; warnings identify incomplete estimates.',
  )
  .configure({ ref: 'CostEstimate' })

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
})
  .describe('Actual resource cost measured while the query executed.')
  .configure({ ref: 'ActualCost' })

export type ActualCost = typeof ActualCostSchema.infer

export const QueryCostComparisonSchema = type({
  estimated: CostEstimateSchema,
  actual: ActualCostSchema,
  '+': 'reject',
})
  .describe(
    'Estimated storage input paired with the actual cost measured during execution. The estimated cost has no peakSamples; the actual cost includes it. Requires the query-cost feature flag (--enable-feature=query-cost).',
  )
  .configure({ ref: 'QueryCostComparison' })

export type QueryCostComparison = typeof QueryCostComparisonSchema.infer

export const FloatSeriesSchema = type({
  metric: LabelsSchema,
  values: type(type(type('number | string').array()).and(type('unknown[] == 2')))
    .array()
    .describe('Array of [timestamp, stringValue] pairs for float values.'),
  '+': 'reject',
})
  .describe('A time series with float values.')
  .configure({ ref: 'FloatSeries' })

export type FloatSeries = typeof FloatSeriesSchema.infer

export const HistogramSeriesSchema = type({
  metric: LabelsSchema,
  histograms: type(
    type(type(type('number').or(HistogramValueSchema)).array()).and(type('unknown[] == 2')),
  )
    .array()
    .describe('Array of [timestamp, histogramObject] pairs for histogram values.'),
  '+': 'reject',
})
  .describe('A time series with native histogram values.')
  .configure({ ref: 'HistogramSeries' })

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
  .configure({ ref: 'QueryData' })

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
})
  .describe('Response body for instant query.')
  .configure({ ref: 'QueryOutputBody' })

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
})
  .describe('Response body for range query.')
  .configure({ ref: 'QueryRangeOutputBody' })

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
})
  .describe('POST request body for instant query.')
  .configure({ ref: 'QueryPostInputBody' })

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
})
  .describe('POST request body for range query.')
  .configure({ ref: 'QueryRangePostInputBody' })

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
})
  .describe('Generic response body.')
  .configure({ ref: 'QueryExemplarsOutputBody' })

export type QueryExemplarsOutputBody = typeof QueryExemplarsOutputBodySchema.infer

export const QueryExemplarsPostInputBodySchema = type({
  query: type('string').describe('Form field: The query to execute.'),
  'start?': type('string').describe('Form field: The start time of the query.'),
  'end?': type('string').describe('Form field: The end time of the query.'),
  '+': 'reject',
})
  .describe('POST request body for exemplars query.')
  .configure({ ref: 'QueryExemplarsPostInputBody' })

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
})
  .describe('Response body for format query endpoint.')
  .configure({ ref: 'FormatQueryOutputBody' })

export type FormatQueryOutputBody = typeof FormatQueryOutputBodySchema.infer

export const FormatQueryPostInputBodySchema = type({
  query: type('string').describe('Form field: The query to format.'),
  '+': 'reject',
})
  .describe('POST request body for format query.')
  .configure({ ref: 'FormatQueryPostInputBody' })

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
})
  .describe('Generic response body.')
  .configure({ ref: 'ParseQueryOutputBody' })

export type ParseQueryOutputBody = typeof ParseQueryOutputBodySchema.infer

export const ParseQueryPostInputBodySchema = type({
  query: type('string').describe('Form field: The query to parse.'),
  '+': 'reject',
})
  .describe('POST request body for parse query.')
  .configure({ ref: 'ParseQueryPostInputBody' })

export type ParseQueryPostInputBody = typeof ParseQueryPostInputBodySchema.infer

export const QueryCostDataSchema = type({ estimate: CostEstimateSchema, '+': 'reject' })
  .describe('Estimated cost of a query computed without executing it.')
  .configure({ ref: 'QueryCostData' })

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
})
  .describe('Response body for query cost estimation.')
  .configure({ ref: 'QueryCostOutputBody' })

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
})
  .describe('POST request body for instant query cost estimation.')
  .configure({ ref: 'QueryCostPostInputBody' })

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
})
  .describe('POST request body for range query cost estimation.')
  .configure({ ref: 'QueryRangeCostPostInputBody' })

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
})
  .describe('Response body with an array of strings.')
  .configure({ ref: 'LabelsOutputBody' })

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
})
  .describe('POST request body for labels query.')
  .configure({ ref: 'LabelsPostInputBody' })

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
})
  .describe('Response body with an array of strings.')
  .configure({ ref: 'LabelValuesOutputBody' })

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
})
  .describe('POST request body for metric name search.')
  .configure({ ref: 'SearchMetricNamesPostInputBody' })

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
})
  .describe('POST request body for label name search.')
  .configure({ ref: 'SearchLabelNamesPostInputBody' })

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
})
  .describe('POST request body for label value search.')
  .configure({ ref: 'SearchLabelValuesPostInputBody' })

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
})
  .describe('Response body with an array of label sets.')
  .configure({ ref: 'SeriesOutputBody' })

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
})
  .describe('POST request body for series query.')
  .configure({ ref: 'SeriesPostInputBody' })

export type SeriesPostInputBody = typeof SeriesPostInputBodySchema.infer

export const MetadataSchema = type({
  type: type('string').describe('Metric type (counter, gauge, histogram, summary, or untyped).'),
  unit: type('string').describe('Unit of the metric.'),
  help: type('string').describe('Help text describing the metric.'),
  '+': 'reject',
})
  .describe('Metric metadata.')
  .configure({ ref: 'Metadata' })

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
})
  .describe('Response body for metadata endpoint.')
  .configure({ ref: 'MetadataOutputBody' })

export type MetadataOutputBody = typeof MetadataOutputBodySchema.infer

export const MetricMetadataSchema = type({
  target: LabelsSchema,
  'metric?': type('string').describe('Metric name.'),
  type: type('string').describe('Metric type (counter, gauge, histogram, summary, or untyped).'),
  help: type('string').describe('Help text describing the metric.'),
  unit: type('string').describe('Unit of the metric.'),
  '+': 'reject',
})
  .describe('Target metric metadata.')
  .configure({ ref: 'MetricMetadata' })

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
})
  .describe('Scrape target information.')
  .configure({ ref: 'Target' })

export type Target = typeof TargetSchema.infer

export const DroppedTargetSchema = type({
  discoveredLabels: LabelsSchema,
  scrapePool: type('string').describe('Name of the scrape pool.'),
  '+': 'reject',
})
  .describe('Dropped target information.')
  .configure({ ref: 'DroppedTarget' })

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
})
  .describe('Target discovery information including active and dropped targets.')
  .configure({ ref: 'TargetDiscovery' })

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
})
  .describe('Response body for targets endpoint.')
  .configure({ ref: 'TargetsOutputBody' })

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
})
  .describe('Response body with an array of metric metadata.')
  .configure({ ref: 'TargetMetadataOutputBody' })

export type TargetMetadataOutputBody = typeof TargetMetadataOutputBodySchema.infer

export const ScrapePoolsDiscoverySchema = type({ scrapePools: 'string[]', '+': 'reject' })
  .describe('List of all configured scrape pools.')
  .configure({ ref: 'ScrapePoolsDiscovery' })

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
})
  .describe('Response body for scrape pools endpoint.')
  .configure({ ref: 'ScrapePoolsOutputBody' })

export type ScrapePoolsOutputBody = typeof ScrapePoolsOutputBodySchema.infer

export const ScrapePoolConfigDataSchema = type({
  yaml: type('string').describe('Effective scrape pool configuration in YAML format.'),
  '+': 'reject',
})
  .describe('Effective configuration for a scrape pool.')
  .configure({ ref: 'ScrapePoolConfigData' })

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
})
  .describe('Response body for scrape pool config endpoint.')
  .configure({ ref: 'ScrapePoolConfigOutputBody' })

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
})
  .describe('Relabel configuration.')
  .configure({ ref: 'Config' })

export type Config = typeof ConfigSchema.infer

export const RelabelStepSchema = type({
  rule: ConfigSchema,
  output: LabelsSchema,
  keep: 'boolean',
  '+': 'reject',
})
  .describe('Relabel step showing the rule, output, and whether the target was kept.')
  .configure({ ref: 'RelabelStep' })

export type RelabelStep = typeof RelabelStepSchema.infer

export const RelabelStepsResponseSchema = type({
  steps: type(RelabelStepSchema).array(),
  '+': 'reject',
})
  .describe('Relabeling steps response.')
  .configure({ ref: 'RelabelStepsResponse' })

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
})
  .describe('Response body for target relabel steps endpoint.')
  .configure({ ref: 'TargetRelabelStepsOutputBody' })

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
})
  .describe('Rule group information.')
  .configure({ ref: 'RuleGroup' })

export type RuleGroup = typeof RuleGroupSchema.infer

export const RuleDiscoverySchema = type({
  groups: type(RuleGroupSchema).array(),
  'groupNextToken?': type('string').describe('Pagination token for the next page of groups.'),
  '+': 'reject',
})
  .describe('Rule discovery information containing all rule groups.')
  .configure({ ref: 'RuleDiscovery' })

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
})
  .describe('Response body for rules endpoint.')
  .configure({ ref: 'RulesOutputBody' })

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
})
  .describe('Alert information.')
  .configure({ ref: 'Alert' })

export type Alert = typeof AlertSchema.infer

export const AlertDiscoverySchema = type({ alerts: type(AlertSchema).array(), '+': 'reject' })
  .describe('Alert discovery information containing all active alerts.')
  .configure({ ref: 'AlertDiscovery' })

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
})
  .describe('Response body for alerts endpoint.')
  .configure({ ref: 'AlertsOutputBody' })

export type AlertsOutputBody = typeof AlertsOutputBodySchema.infer

export const AlertmanagerTargetSchema = type({
  url: type('string').describe('URL of the Alertmanager instance.'),
  '+': 'reject',
})
  .describe('Alertmanager target information.')
  .configure({ ref: 'AlertmanagerTarget' })

export type AlertmanagerTarget = typeof AlertmanagerTargetSchema.infer

export const AlertmanagerDiscoverySchema = type({
  activeAlertmanagers: type(AlertmanagerTargetSchema).array(),
  droppedAlertmanagers: type(AlertmanagerTargetSchema).array(),
  '+': 'reject',
})
  .describe('Alertmanager discovery information including active and dropped instances.')
  .configure({ ref: 'AlertmanagerDiscovery' })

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
})
  .describe('Response body for alertmanagers endpoint.')
  .configure({ ref: 'AlertmanagersOutputBody' })

export type AlertmanagersOutputBody = typeof AlertmanagersOutputBodySchema.infer

export const StatusConfigDataSchema = type({
  yaml: type('string').describe('Prometheus configuration in YAML format.'),
  '+': 'reject',
})
  .describe('Prometheus configuration.')
  .configure({ ref: 'StatusConfigData' })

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
})
  .describe('Response body for status config endpoint.')
  .configure({ ref: 'StatusConfigOutputBody' })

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
})
  .describe('Prometheus runtime information.')
  .configure({ ref: 'RuntimeInfo' })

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
})
  .describe('Response body for status runtime info endpoint.')
  .configure({ ref: 'StatusRuntimeInfoOutputBody' })

export type StatusRuntimeInfoOutputBody = typeof StatusRuntimeInfoOutputBodySchema.infer

export const PrometheusVersionSchema = type({
  version: 'string',
  revision: 'string',
  branch: 'string',
  buildUser: 'string',
  buildDate: 'string',
  goVersion: 'string',
  '+': 'reject',
})
  .describe('Prometheus version information.')
  .configure({ ref: 'PrometheusVersion' })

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
})
  .describe('Response body for status build info endpoint.')
  .configure({ ref: 'StatusBuildInfoOutputBody' })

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
})
  .describe('Response body for status flags endpoint.')
  .configure({ ref: 'StatusFlagsOutputBody' })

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
})
  .describe('TSDB head statistics.')
  .configure({ ref: 'HeadStats' })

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
})
  .describe('TSDB statistic.')
  .configure({ ref: 'TSDBStat' })

export type TSDBStat = typeof TSDBStatSchema.infer

export const TSDBStatusSchema = type({
  headStats: HeadStatsSchema,
  seriesCountByMetricName: type(TSDBStatSchema).array(),
  labelValueCountByLabelName: type(TSDBStatSchema).array(),
  memoryInBytesByLabelName: type(TSDBStatSchema).array(),
  seriesCountByLabelValuePair: type(TSDBStatSchema).array(),
  '+': 'reject',
})
  .describe('TSDB status information.')
  .configure({ ref: 'TSDBStatus' })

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
})
  .describe('Response body for status TSDB endpoint.')
  .configure({ ref: 'StatusTSDBOutputBody' })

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
})
  .describe('Block descriptor.')
  .configure({ ref: 'BlockDesc' })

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
})
  .describe('Block statistics.')
  .configure({ ref: 'BlockStats' })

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
})
  .describe('Block compaction metadata.')
  .configure({ ref: 'BlockMetaCompaction' })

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
})
  .describe('Block metadata.')
  .configure({ ref: 'BlockMeta' })

export type BlockMeta = typeof BlockMetaSchema.infer

export const StatusTSDBBlocksDataSchema = type({
  blocks: type(BlockMetaSchema).array(),
  '+': 'reject',
})
  .describe('TSDB blocks information.')
  .configure({ ref: 'StatusTSDBBlocksData' })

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
})
  .describe('Response body for status TSDB blocks endpoint.')
  .configure({ ref: 'StatusTSDBBlocksOutputBody' })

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
})
  .describe('WAL replay status.')
  .configure({ ref: 'StatusWALReplayData' })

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
})
  .describe('Response body for status WAL replay endpoint.')
  .configure({ ref: 'StatusWALReplayOutputBody' })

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
})
  .describe('Generic response body.')
  .configure({ ref: 'StatusSelfMetricsOutputBody' })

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
})
  .describe('Response body containing only status.')
  .configure({ ref: 'DeleteSeriesOutputBody' })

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
})
  .describe('Response body containing only status.')
  .configure({ ref: 'CleanTombstonesOutputBody' })

export type CleanTombstonesOutputBody = typeof CleanTombstonesOutputBodySchema.infer

export const DataStructSchema = type({ name: 'string', '+': 'reject' })
  .describe('Generic data structure with a name field.')
  .configure({ ref: 'DataStruct' })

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
})
  .describe('Response body for snapshot endpoint.')
  .configure({ ref: 'SnapshotOutputBody' })

export type SnapshotOutputBody = typeof SnapshotOutputBodySchema.infer

export const NotificationSchema = type({
  text: 'string',
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  active: 'boolean',
  '+': 'reject',
})
  .describe('Server notification.')
  .configure({ ref: 'Notification' })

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
})
  .describe('Response body with an array of notifications.')
  .configure({ ref: 'NotificationsOutputBody' })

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
})
  .describe('Generic response body.')
  .configure({ ref: 'FeaturesOutputBody' })

export type FeaturesOutputBody = typeof FeaturesOutputBodySchema.infer
