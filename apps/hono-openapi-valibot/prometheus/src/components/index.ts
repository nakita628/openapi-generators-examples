import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      errorType: v.pipe(
        v.string(),
        v.description('Type of error that occurred.'),
        v.metadata({ examples: ['bad_data'] }),
      ),
      error: v.pipe(
        v.string(),
        v.description('Human-readable error message.'),
        v.metadata({ examples: ['invalid parameter'] }),
      ),
    }),
    v.description('Error response.'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const LabelsSchema = v.pipe(
  v.pipe(v.any(), v.description('Label set represented as a key-value map.')),
  v.metadata({ ref: 'Labels' }),
)

export type Labels = v.InferOutput<typeof LabelsSchema>

export const FloatSampleSchema = v.pipe(
  v.pipe(
    v.strictObject({
      metric: LabelsSchema,
      value: v.pipe(
        v.pipe(v.array(v.union([v.number(), v.string()])), v.length(2)),
        v.description('Timestamp and float value as [unixTimestamp, stringValue].'),
        v.metadata({ examples: [[1767436620, '1']] }),
      ),
    }),
    v.description('A sample with a float value.'),
  ),
  v.metadata({ ref: 'FloatSample' }),
)

export type FloatSample = v.InferOutput<typeof FloatSampleSchema>

export const HistogramValueSchema = v.pipe(
  v.pipe(
    v.strictObject({
      count: v.pipe(v.string(), v.description('Total count of observations.')),
      sum: v.pipe(v.string(), v.description('Sum of all observed values.')),
      buckets: v.optional(
        v.pipe(
          v.array(v.array(v.union([v.number(), v.string()]))),
          v.description('Histogram buckets as [boundary_rule, lower, upper, count].'),
        ),
      ),
    }),
    v.description('Native histogram value representation.'),
  ),
  v.metadata({ ref: 'HistogramValue' }),
)

export type HistogramValue = v.InferOutput<typeof HistogramValueSchema>

export const HistogramSampleSchema = v.pipe(
  v.pipe(
    v.strictObject({
      metric: LabelsSchema,
      histogram: v.pipe(
        v.pipe(v.array(v.union([v.number(), HistogramValueSchema])), v.length(2)),
        v.description('Timestamp and histogram value as [unixTimestamp, histogramObject].'),
        v.metadata({ examples: [[1767436620, { buckets: [], count: '60', sum: '120' }]] }),
      ),
    }),
    v.description('A sample with a native histogram value.'),
  ),
  v.metadata({ ref: 'HistogramSample' }),
)

export type HistogramSample = v.InferOutput<typeof HistogramSampleSchema>

export const QueryStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        timings: v.partial(
          v.object({
            evalTotalTime: v.pipe(v.number(), v.description('Total evaluation time in seconds.')),
            resultSortTime: v.pipe(
              v.number(),
              v.description('Time spent sorting results in seconds.'),
            ),
            queryPreparationTime: v.pipe(
              v.number(),
              v.description('Query preparation time in seconds.'),
            ),
            innerEvalTime: v.pipe(v.number(), v.description('Inner evaluation time in seconds.')),
            execQueueTime: v.pipe(
              v.number(),
              v.description('Execution queue wait time in seconds.'),
            ),
            execTotalTime: v.pipe(v.number(), v.description('Total execution time in seconds.')),
          }),
        ),
        samples: v.partial(
          v.object({
            totalQueryableSamples: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Logical underlying sample consumption, including subqueries but excluding their materialized results. Overlapping windows can count the same sample repeatedly.',
              ),
            ),
            peakSamples: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Peak number of samples in memory.'),
            ),
            totalQueryableSamplesPerStep: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.array(v.number()), v.length(2)),
                  v.description('Timestamp and sample count as [timestamp, count].'),
                ),
              ),
              v.description(
                'Logical underlying sample consumption per step (only included with stats=all).',
              ),
            ),
            seriesTouched: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Number of series consumed during execution, summed across selectors. Repeated selectors can count the same series more than once.',
              ),
            ),
            samplesRead: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Evaluator input samples, counting only new points across overlapping range-vector windows. With query-cost enabled, includes all evaluated subquery steps; otherwise only consumed windows. Not physical storage I/O.',
              ),
            ),
            samplesReadPerStep: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.array(v.number()), v.length(2)),
                  v.description('Timestamp and sample count as [timestamp, count].'),
                ),
              ),
              v.description(
                'Samples read per step (only included with stats=all when per-step stats enabled).',
              ),
            ),
          }),
        ),
      }),
    ),
    v.description(
      'Query execution statistics (included when the stats query parameter is provided).',
    ),
  ),
  v.metadata({ ref: 'QueryStats' }),
)

export type QueryStats = v.InferOutput<typeof QueryStatsSchema>

export const CostEstimateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      seriesTouched: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Estimated series reads, summed across explicit selectors. Shared series may be counted repeatedly; implicit info() reads are omitted with a warning.',
        ),
      ),
      samplesRead: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Storage input in sample units: one per float, weighted by in-memory size for native histograms.',
        ),
      ),
    }),
    v.description(
      'Estimated storage input. Values may overestimate or underestimate actual cost; warnings identify incomplete estimates.',
    ),
  ),
  v.metadata({ ref: 'CostEstimate' }),
)

export type CostEstimate = v.InferOutput<typeof CostEstimateSchema>

export const ActualCostSchema = v.pipe(
  v.pipe(
    v.strictObject({
      seriesTouched: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Number of series the query loaded, summed per selector. Series shared between selectors may be counted more than once, so this is an upper bound.',
        ),
      ),
      samplesRead: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "Samples read by the evaluator in the engine's sample units; the same quantity as the samplesRead query statistic.",
        ),
      ),
      peakSamples: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Highest number of samples held in memory at once. Omitted when zero.'),
        ),
      ),
    }),
    v.description('Actual resource cost measured while the query executed.'),
  ),
  v.metadata({ ref: 'ActualCost' }),
)

export type ActualCost = v.InferOutput<typeof ActualCostSchema>

export const QueryCostComparisonSchema = v.pipe(
  v.pipe(
    v.strictObject({ estimated: CostEstimateSchema, actual: ActualCostSchema }),
    v.description(
      'Estimated storage input paired with the actual cost measured during execution. The estimated cost has no peakSamples; the actual cost includes it. Requires the query-cost feature flag (--enable-feature=query-cost).',
    ),
  ),
  v.metadata({ ref: 'QueryCostComparison' }),
)

export type QueryCostComparison = v.InferOutput<typeof QueryCostComparisonSchema>

export const FloatSeriesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      metric: LabelsSchema,
      values: v.pipe(
        v.array(v.pipe(v.array(v.union([v.number(), v.string()])), v.length(2))),
        v.description('Array of [timestamp, stringValue] pairs for float values.'),
      ),
    }),
    v.description('A time series with float values.'),
  ),
  v.metadata({ ref: 'FloatSeries' }),
)

export type FloatSeries = v.InferOutput<typeof FloatSeriesSchema>

export const HistogramSeriesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      metric: LabelsSchema,
      histograms: v.pipe(
        v.array(v.pipe(v.array(v.union([v.number(), HistogramValueSchema])), v.length(2))),
        v.description('Array of [timestamp, histogramObject] pairs for histogram values.'),
      ),
    }),
    v.description('A time series with native histogram values.'),
  ),
  v.metadata({ ref: 'HistogramSeries' }),
)

export type HistogramSeries = v.InferOutput<typeof HistogramSeriesSchema>

export const QueryDataSchema = v.pipe(
  v.pipe(
    v.union([
      v.strictObject({
        resultType: v.literal('vector'),
        result: v.pipe(
          v.array(v.union([FloatSampleSchema, HistogramSampleSchema])),
          v.description('Array of samples (either float or histogram).'),
        ),
        stats: v.optional(QueryStatsSchema),
        cost: v.optional(QueryCostComparisonSchema),
      }),
      v.strictObject({
        resultType: v.literal('matrix'),
        result: v.pipe(
          v.array(v.union([FloatSeriesSchema, HistogramSeriesSchema])),
          v.description('Array of time series (either float or histogram).'),
        ),
        stats: v.optional(QueryStatsSchema),
        cost: v.optional(QueryCostComparisonSchema),
      }),
      v.strictObject({
        resultType: v.literal('scalar'),
        result: v.pipe(
          v.pipe(v.array(v.union([v.number(), v.string()])), v.length(2)),
          v.description('Scalar value as [timestamp, stringValue].'),
        ),
        stats: v.optional(QueryStatsSchema),
        cost: v.optional(QueryCostComparisonSchema),
      }),
      v.strictObject({
        resultType: v.literal('string'),
        result: v.pipe(
          v.pipe(v.array(v.string()), v.length(2)),
          v.description('String value as [timestamp, stringValue].'),
        ),
        stats: v.optional(QueryStatsSchema),
        cost: v.optional(QueryCostComparisonSchema),
      }),
    ]),
    v.description("Query result data. The structure of 'result' depends on 'resultType'."),
    v.metadata({
      examples: [
        {
          result: [{ metric: { __name__: 'up', job: 'prometheus' }, value: [1627845600, '1'] }],
          resultType: 'vector',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'QueryData' }),
)

export type QueryData = v.InferOutput<typeof QueryDataSchema>

export const QueryOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: QueryDataSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for instant query.'),
  ),
  v.metadata({ ref: 'QueryOutputBody' }),
)

export type QueryOutputBody = v.InferOutput<typeof QueryOutputBodySchema>

export const QueryRangeOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: QueryDataSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for range query.'),
  ),
  v.metadata({ ref: 'QueryRangeOutputBody' }),
)

export type QueryRangeOutputBody = v.InferOutput<typeof QueryRangeOutputBodySchema>

export const QueryPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Form field: The PromQL query to execute.'),
        v.metadata({ examples: ['up'] }),
      ),
      time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: The evaluation timestamp (optional, defaults to current time).',
          ),
          v.metadata({ examples: ['2023-07-21T20:10:51.781Z'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Form field: The maximum number of metrics to return.'),
          v.metadata({ examples: [100] }),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
      lookback_delta: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: Override the lookback period for this query (optional).'),
          v.metadata({ examples: ['5m'] }),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
          ),
          v.metadata({ examples: ['all'] }),
        ),
      ),
      cost: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
          ),
        ),
      ),
      max_series: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [1000] }),
        ),
      ),
      max_samples_read: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [100000] }),
        ),
      ),
      max_query_duration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
    }),
    v.description('POST request body for instant query.'),
  ),
  v.metadata({ ref: 'QueryPostInputBody' }),
)

export type QueryPostInputBody = v.InferOutput<typeof QueryPostInputBodySchema>

export const QueryRangePostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Form field: The query to execute.'),
        v.metadata({ examples: ['rate(http_requests_total[5m])'] }),
      ),
      start: v.pipe(
        v.string(),
        v.description('Form field: The start time of the query.'),
        v.metadata({ examples: ['2023-07-21T20:10:30.781Z'] }),
      ),
      end: v.pipe(
        v.string(),
        v.description('Form field: The end time of the query.'),
        v.metadata({ examples: ['2023-07-21T20:20:30.781Z'] }),
      ),
      step: v.pipe(
        v.string(),
        v.description('Form field: The step size of the query.'),
        v.metadata({ examples: ['15s'] }),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Form field: The maximum number of metrics to return.'),
          v.metadata({ examples: [100] }),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
      lookback_delta: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: Override the lookback period for this query (optional).'),
          v.metadata({ examples: ['5m'] }),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
          ),
          v.metadata({ examples: ['all'] }),
        ),
      ),
      cost: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
          ),
        ),
      ),
      max_series: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [1000] }),
        ),
      ),
      max_samples_read: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [100000] }),
        ),
      ),
      max_query_duration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
    }),
    v.description('POST request body for range query.'),
  ),
  v.metadata({ ref: 'QueryRangePostInputBody' }),
)

export type QueryRangePostInputBody = v.InferOutput<typeof QueryRangePostInputBodySchema>

export const QueryExemplarsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.any(),
        v.description('Response data (structure varies by endpoint).'),
        v.metadata({ examples: [{ result: 'ok' }] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Generic response body.'),
  ),
  v.metadata({ ref: 'QueryExemplarsOutputBody' }),
)

export type QueryExemplarsOutputBody = v.InferOutput<typeof QueryExemplarsOutputBodySchema>

export const QueryExemplarsPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Form field: The query to execute.'),
        v.metadata({ examples: ['http_requests_total'] }),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The start time of the query.'),
          v.metadata({ examples: ['2023-07-21T20:00:00.000Z'] }),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The end time of the query.'),
          v.metadata({ examples: ['2023-07-21T21:00:00.000Z'] }),
        ),
      ),
    }),
    v.description('POST request body for exemplars query.'),
  ),
  v.metadata({ ref: 'QueryExemplarsPostInputBody' }),
)

export type QueryExemplarsPostInputBody = v.InferOutput<typeof QueryExemplarsPostInputBodySchema>

export const FormatQueryOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.string(),
        v.description('Formatted query string.'),
        v.metadata({ examples: ['sum by(status) (rate(http_requests_total[5m]))'] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for format query endpoint.'),
  ),
  v.metadata({ ref: 'FormatQueryOutputBody' }),
)

export type FormatQueryOutputBody = v.InferOutput<typeof FormatQueryOutputBodySchema>

export const FormatQueryPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Form field: The query to format.'),
        v.metadata({ examples: ['sum(rate(http_requests_total[5m])) by (status)'] }),
      ),
    }),
    v.description('POST request body for format query.'),
  ),
  v.metadata({ ref: 'FormatQueryPostInputBody' }),
)

export type FormatQueryPostInputBody = v.InferOutput<typeof FormatQueryPostInputBodySchema>

export const ParseQueryOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.any(),
        v.description('Response data (structure varies by endpoint).'),
        v.metadata({ examples: [{ result: 'ok' }] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Generic response body.'),
  ),
  v.metadata({ ref: 'ParseQueryOutputBody' }),
)

export type ParseQueryOutputBody = v.InferOutput<typeof ParseQueryOutputBodySchema>

export const ParseQueryPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Form field: The query to parse.'),
        v.metadata({ examples: ['sum(rate(http_requests_total[5m]))'] }),
      ),
    }),
    v.description('POST request body for parse query.'),
  ),
  v.metadata({ ref: 'ParseQueryPostInputBody' }),
)

export type ParseQueryPostInputBody = v.InferOutput<typeof ParseQueryPostInputBodySchema>

export const QueryCostDataSchema = v.pipe(
  v.pipe(
    v.strictObject({ estimate: CostEstimateSchema }),
    v.description('Estimated cost of a query computed without executing it.'),
  ),
  v.metadata({ ref: 'QueryCostData' }),
)

export type QueryCostData = v.InferOutput<typeof QueryCostDataSchema>

export const QueryCostOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: QueryCostDataSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for query cost estimation.'),
  ),
  v.metadata({ ref: 'QueryCostOutputBody' }),
)

export type QueryCostOutputBody = v.InferOutput<typeof QueryCostOutputBodySchema>

export const QueryCostPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Form field: The PromQL query to estimate.'),
        v.metadata({ examples: ['up'] }),
      ),
      time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: The evaluation timestamp (optional, defaults to current time).',
          ),
          v.metadata({ examples: ['2023-07-21T20:10:51.781Z'] }),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
      lookback_delta: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: Override the lookback period for this query (optional).'),
          v.metadata({ examples: ['5m'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
          ),
          v.metadata({ examples: ['all'] }),
        ),
      ),
      cost: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
          ),
        ),
      ),
      max_series: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [1000] }),
        ),
      ),
      max_samples_read: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [100000] }),
        ),
      ),
      max_query_duration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
    }),
    v.description('POST request body for instant query cost estimation.'),
  ),
  v.metadata({ ref: 'QueryCostPostInputBody' }),
)

export type QueryCostPostInputBody = v.InferOutput<typeof QueryCostPostInputBodySchema>

export const QueryRangeCostPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Form field: The PromQL query to estimate.'),
        v.metadata({ examples: ['rate(http_requests_total[5m])'] }),
      ),
      start: v.pipe(
        v.string(),
        v.description('Form field: The start time of the query.'),
        v.metadata({ examples: ['2023-07-21T20:10:30.781Z'] }),
      ),
      end: v.pipe(
        v.string(),
        v.description('Form field: The end time of the query.'),
        v.metadata({ examples: ['2023-07-21T20:20:30.781Z'] }),
      ),
      step: v.pipe(
        v.string(),
        v.description('Form field: The step size of the query.'),
        v.metadata({ examples: ['15s'] }),
      ),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
      lookback_delta: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: Override the lookback period for this query (optional).'),
          v.metadata({ examples: ['5m'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
          ),
          v.metadata({ examples: ['all'] }),
        ),
      ),
      cost: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
          ),
        ),
      ),
      max_series: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [1000] }),
        ),
      ),
      max_samples_read: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: [100000] }),
        ),
      ),
      max_query_duration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          ),
          v.metadata({ examples: ['30s'] }),
        ),
      ),
    }),
    v.description('POST request body for range query cost estimation.'),
  ),
  v.metadata({ ref: 'QueryRangeCostPostInputBody' }),
)

export type QueryRangeCostPostInputBody = v.InferOutput<typeof QueryRangeCostPostInputBodySchema>

export const LabelsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['__name__', 'job', 'instance']] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body with an array of strings.'),
  ),
  v.metadata({ ref: 'LabelsOutputBody' }),
)

export type LabelsOutputBody = v.InferOutput<typeof LabelsOutputBodySchema>

export const LabelsPostInputBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        start: v.pipe(
          v.string(),
          v.description('Form field: The start time of the query.'),
          v.metadata({ examples: ['2023-07-21T20:00:00.000Z'] }),
        ),
        end: v.pipe(
          v.string(),
          v.description('Form field: The end time of the query.'),
          v.metadata({ examples: ['2023-07-21T21:00:00.000Z'] }),
        ),
        'match[]': v.pipe(
          v.array(v.string()),
          v.description(
            'Form field: Series selector argument that selects the series from which to read the label names.',
          ),
          v.metadata({ examples: [['{job="prometheus"}']] }),
        ),
        limit: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Form field: The maximum number of label names to return.'),
          v.metadata({ examples: [100] }),
        ),
      }),
    ),
    v.description('POST request body for labels query.'),
  ),
  v.metadata({ ref: 'LabelsPostInputBody' }),
)

export type LabelsPostInputBody = v.InferOutput<typeof LabelsPostInputBodySchema>

export const LabelValuesOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['__name__', 'job', 'instance']] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body with an array of strings.'),
  ),
  v.metadata({ ref: 'LabelValuesOutputBody' }),
)

export type LabelValuesOutputBody = v.InferOutput<typeof LabelValuesOutputBodySchema>

export const SearchMetricNamesPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      'match[]': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Form field: Series selector argument used to scope metric discovery.'),
          v.metadata({ examples: [['{job="prometheus"}']] }),
        ),
      ),
      'search[]': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Form field: One or more search terms matched against metric names (OR logic).',
          ),
          v.metadata({ examples: [['http_req']] }),
        ),
      ),
      search_expr: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
          ),
          v.metadata({ examples: ['http AND NOT bucket'] }),
        ),
      ),
      fuzz_threshold: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          ),
          v.metadata({ examples: [80] }),
        ),
      ),
      fuzz_alg: v.optional(
        v.pipe(
          v.picklist(['subsequence', 'jarowinkler']),
          v.description(
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          ),
          v.metadata({ examples: ['subsequence'] }),
        ),
      ),
      case_sensitive: v.optional(
        v.pipe(v.boolean(), v.description('Form field: Whether matching is case-sensitive.')),
      ),
      sort_by: v.optional(
        v.pipe(
          v.picklist(['alpha', 'score']),
          v.description(
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          ),
          v.metadata({ examples: ['alpha'] }),
        ),
      ),
      sort_dir: v.optional(
        v.pipe(
          v.picklist(['asc', 'dsc']),
          v.description(
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          ),
          v.metadata({ examples: ['asc'] }),
        ),
      ),
      include_score: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Form field: Include the relevance score in each result record.'),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The start time of the query.'),
          v.metadata({ examples: ['2026-01-02T12:37:00.000Z'] }),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The end time of the query.'),
          v.metadata({ examples: ['2026-01-02T13:37:00.000Z'] }),
        ),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          100n,
        ),
        v.description('Form field: The maximum number of results to return.'),
        v.metadata({ examples: [20] }),
      ),
      batch_size: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          100n,
        ),
        v.description(
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        ),
        v.metadata({ examples: [20] }),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
          ),
        ),
      ),
      include_metadata: v.optional(
        v.pipe(v.boolean(), v.description('Form field: Include metric metadata in each result.')),
      ),
    }),
    v.description('POST request body for metric name search.'),
  ),
  v.metadata({ ref: 'SearchMetricNamesPostInputBody' }),
)

export type SearchMetricNamesPostInputBody = v.InferOutput<
  typeof SearchMetricNamesPostInputBodySchema
>

export const SearchLabelNamesPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      'match[]': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Form field: Series selector argument used to scope label discovery.'),
          v.metadata({ examples: [['{__name__="up"}']] }),
        ),
      ),
      'search[]': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Form field: One or more search terms matched against label names (OR logic).',
          ),
          v.metadata({ examples: [['inst']] }),
        ),
      ),
      search_expr: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
          ),
          v.metadata({ examples: ['inst OR job'] }),
        ),
      ),
      fuzz_threshold: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          ),
          v.metadata({ examples: [80] }),
        ),
      ),
      fuzz_alg: v.optional(
        v.pipe(
          v.picklist(['subsequence', 'jarowinkler']),
          v.description(
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          ),
          v.metadata({ examples: ['subsequence'] }),
        ),
      ),
      case_sensitive: v.optional(
        v.pipe(v.boolean(), v.description('Form field: Whether matching is case-sensitive.')),
      ),
      sort_by: v.optional(
        v.pipe(
          v.picklist(['alpha', 'score']),
          v.description(
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          ),
          v.metadata({ examples: ['alpha'] }),
        ),
      ),
      sort_dir: v.optional(
        v.pipe(
          v.picklist(['asc', 'dsc']),
          v.description(
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          ),
          v.metadata({ examples: ['asc'] }),
        ),
      ),
      include_score: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Form field: Include the relevance score in each result record.'),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The start time of the query.'),
          v.metadata({ examples: ['2026-01-02T12:37:00.000Z'] }),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The end time of the query.'),
          v.metadata({ examples: ['2026-01-02T13:37:00.000Z'] }),
        ),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          100n,
        ),
        v.description('Form field: The maximum number of results to return.'),
        v.metadata({ examples: [20] }),
      ),
      batch_size: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          100n,
        ),
        v.description(
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        ),
        v.metadata({ examples: [20] }),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
          ),
        ),
      ),
    }),
    v.description('POST request body for label name search.'),
  ),
  v.metadata({ ref: 'SearchLabelNamesPostInputBody' }),
)

export type SearchLabelNamesPostInputBody = v.InferOutput<
  typeof SearchLabelNamesPostInputBodySchema
>

export const SearchLabelValuesPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      label: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Label name whose values should be searched. Required unless cursor is set.',
          ),
          v.metadata({ examples: ['instance'] }),
        ),
      ),
      'match[]': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Form field: Series selector argument used to scope label value discovery.',
          ),
          v.metadata({ examples: [['up']] }),
        ),
      ),
      'search[]': v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Form field: One or more search terms matched against label values (OR logic).',
          ),
          v.metadata({ examples: [['909']] }),
        ),
      ),
      search_expr: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
          ),
          v.metadata({ examples: ['909 AND NOT 9091'] }),
        ),
      ),
      fuzz_threshold: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          ),
          v.metadata({ examples: [80] }),
        ),
      ),
      fuzz_alg: v.optional(
        v.pipe(
          v.picklist(['subsequence', 'jarowinkler']),
          v.description(
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          ),
          v.metadata({ examples: ['subsequence'] }),
        ),
      ),
      case_sensitive: v.optional(
        v.pipe(v.boolean(), v.description('Form field: Whether matching is case-sensitive.')),
      ),
      sort_by: v.optional(
        v.pipe(
          v.picklist(['alpha', 'score']),
          v.description(
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          ),
          v.metadata({ examples: ['alpha'] }),
        ),
      ),
      sort_dir: v.optional(
        v.pipe(
          v.picklist(['asc', 'dsc']),
          v.description(
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          ),
          v.metadata({ examples: ['asc'] }),
        ),
      ),
      include_score: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Form field: Include the relevance score in each result record.'),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The start time of the query.'),
          v.metadata({ examples: ['2026-01-02T12:37:00.000Z'] }),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The end time of the query.'),
          v.metadata({ examples: ['2026-01-02T13:37:00.000Z'] }),
        ),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          100n,
        ),
        v.description('Form field: The maximum number of results to return.'),
        v.metadata({ examples: [20] }),
      ),
      batch_size: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          100n,
        ),
        v.description(
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        ),
        v.metadata({ examples: [20] }),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
          ),
        ),
      ),
    }),
    v.description('POST request body for label value search.'),
  ),
  v.metadata({ ref: 'SearchLabelValuesPostInputBody' }),
)

export type SearchLabelValuesPostInputBody = v.InferOutput<
  typeof SearchLabelValuesPostInputBodySchema
>

export const SeriesOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.array(LabelsSchema),
        v.metadata({
          examples: [[{ __name__: 'up', instance: 'localhost:9090', job: 'prometheus' }]],
        }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body with an array of label sets.'),
  ),
  v.metadata({ ref: 'SeriesOutputBody' }),
)

export type SeriesOutputBody = v.InferOutput<typeof SeriesOutputBodySchema>

export const SeriesPostInputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      start: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The start time of the query.'),
          v.metadata({ examples: ['2023-07-21T20:00:00.000Z'] }),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.description('Form field: The end time of the query.'),
          v.metadata({ examples: ['2023-07-21T21:00:00.000Z'] }),
        ),
      ),
      'match[]': v.pipe(
        v.array(v.string()),
        v.description('Form field: Series selector argument that selects the series to return.'),
        v.metadata({ examples: [['{job="prometheus"}']] }),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Form field: The maximum number of series to return.'),
          v.metadata({ examples: [100] }),
        ),
      ),
    }),
    v.description('POST request body for series query.'),
  ),
  v.metadata({ ref: 'SeriesPostInputBody' }),
)

export type SeriesPostInputBody = v.InferOutput<typeof SeriesPostInputBodySchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(
        v.string(),
        v.description('Metric type (counter, gauge, histogram, summary, or untyped).'),
      ),
      unit: v.pipe(v.string(), v.description('Unit of the metric.')),
      help: v.pipe(v.string(), v.description('Help text describing the metric.')),
    }),
    v.description('Metric metadata.'),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MetadataOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.record(v.string(), v.array(MetadataSchema)),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for metadata endpoint.'),
  ),
  v.metadata({ ref: 'MetadataOutputBody' }),
)

export type MetadataOutputBody = v.InferOutput<typeof MetadataOutputBodySchema>

export const MetricMetadataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      target: LabelsSchema,
      metric: v.optional(v.pipe(v.string(), v.description('Metric name.'))),
      type: v.pipe(
        v.string(),
        v.description('Metric type (counter, gauge, histogram, summary, or untyped).'),
      ),
      help: v.pipe(v.string(), v.description('Help text describing the metric.')),
      unit: v.pipe(v.string(), v.description('Unit of the metric.')),
    }),
    v.description('Target metric metadata.'),
  ),
  v.metadata({ ref: 'MetricMetadata' }),
)

export type MetricMetadata = v.InferOutput<typeof MetricMetadataSchema>

export const TargetSchema = v.pipe(
  v.pipe(
    v.strictObject({
      discoveredLabels: LabelsSchema,
      labels: LabelsSchema,
      scrapePool: v.pipe(v.string(), v.description('Name of the scrape pool.')),
      scrapeUrl: v.pipe(v.string(), v.description('URL of the target.')),
      globalUrl: v.pipe(v.string(), v.description('Global URL of the target.')),
      lastError: v.pipe(v.string(), v.description('Last error message from scraping.')),
      lastScrape: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the last scrape.'),
      ),
      lastScrapeDuration: v.pipe(
        v.number(),
        v.description('Duration of the last scrape in seconds.'),
      ),
      health: v.pipe(
        v.string(),
        v.description('Health status of the target (up, down, or unknown).'),
      ),
      scrapeInterval: v.pipe(v.string(), v.description('Scrape interval for this target.')),
      scrapeTimeout: v.pipe(v.string(), v.description('Scrape timeout for this target.')),
    }),
    v.description('Scrape target information.'),
  ),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const DroppedTargetSchema = v.pipe(
  v.pipe(
    v.strictObject({
      discoveredLabels: LabelsSchema,
      scrapePool: v.pipe(v.string(), v.description('Name of the scrape pool.')),
    }),
    v.description('Dropped target information.'),
  ),
  v.metadata({ ref: 'DroppedTarget' }),
)

export type DroppedTarget = v.InferOutput<typeof DroppedTargetSchema>

export const TargetDiscoverySchema = v.pipe(
  v.pipe(
    v.strictObject({
      activeTargets: v.array(TargetSchema),
      droppedTargets: v.array(DroppedTargetSchema),
      droppedTargetCounts: v.record(
        v.string(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
    v.description('Target discovery information including active and dropped targets.'),
  ),
  v.metadata({ ref: 'TargetDiscovery' }),
)

export type TargetDiscovery = v.InferOutput<typeof TargetDiscoverySchema>

export const TargetsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: TargetDiscoverySchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for targets endpoint.'),
  ),
  v.metadata({ ref: 'TargetsOutputBody' }),
)

export type TargetsOutputBody = v.InferOutput<typeof TargetsOutputBodySchema>

export const TargetMetadataOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.array(MetricMetadataSchema),
        v.metadata({
          examples: [
            [
              {
                help: 'The current health status of the target',
                metric: 'up',
                target: { instance: 'localhost:9090', job: 'prometheus' },
                type: 'gauge',
                unit: '',
              },
            ],
          ],
        }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body with an array of metric metadata.'),
  ),
  v.metadata({ ref: 'TargetMetadataOutputBody' }),
)

export type TargetMetadataOutputBody = v.InferOutput<typeof TargetMetadataOutputBodySchema>

export const ScrapePoolsDiscoverySchema = v.pipe(
  v.pipe(
    v.strictObject({ scrapePools: v.array(v.string()) }),
    v.description('List of all configured scrape pools.'),
  ),
  v.metadata({ ref: 'ScrapePoolsDiscovery' }),
)

export type ScrapePoolsDiscovery = v.InferOutput<typeof ScrapePoolsDiscoverySchema>

export const ScrapePoolsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: ScrapePoolsDiscoverySchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for scrape pools endpoint.'),
  ),
  v.metadata({ ref: 'ScrapePoolsOutputBody' }),
)

export type ScrapePoolsOutputBody = v.InferOutput<typeof ScrapePoolsOutputBodySchema>

export const ScrapePoolConfigDataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      yaml: v.pipe(
        v.string(),
        v.description('Effective scrape pool configuration in YAML format.'),
      ),
    }),
    v.description('Effective configuration for a scrape pool.'),
  ),
  v.metadata({ ref: 'ScrapePoolConfigData' }),
)

export type ScrapePoolConfigData = v.InferOutput<typeof ScrapePoolConfigDataSchema>

export const ScrapePoolConfigOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: ScrapePoolConfigDataSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for scrape pool config endpoint.'),
  ),
  v.metadata({ ref: 'ScrapePoolConfigOutputBody' }),
)

export type ScrapePoolConfigOutputBody = v.InferOutput<typeof ScrapePoolConfigOutputBodySchema>

export const ConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        source_labels: v.pipe(v.array(v.string()), v.description('Source labels for relabeling.')),
        separator: v.pipe(v.string(), v.description('Separator for source label values.')),
        regex: v.pipe(v.string(), v.description('Regular expression for matching.')),
        modulus: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Modulus for hash-based relabeling.'),
        ),
        target_label: v.pipe(v.string(), v.description('Target label name.')),
        replacement: v.pipe(v.string(), v.description('Replacement value.')),
        action: v.pipe(v.string(), v.description('Relabel action.')),
      }),
    ),
    v.description('Relabel configuration.'),
  ),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const RelabelStepSchema = v.pipe(
  v.pipe(
    v.strictObject({ rule: ConfigSchema, output: LabelsSchema, keep: v.boolean() }),
    v.description('Relabel step showing the rule, output, and whether the target was kept.'),
  ),
  v.metadata({ ref: 'RelabelStep' }),
)

export type RelabelStep = v.InferOutput<typeof RelabelStepSchema>

export const RelabelStepsResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({ steps: v.array(RelabelStepSchema) }),
    v.description('Relabeling steps response.'),
  ),
  v.metadata({ ref: 'RelabelStepsResponse' }),
)

export type RelabelStepsResponse = v.InferOutput<typeof RelabelStepsResponseSchema>

export const TargetRelabelStepsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: RelabelStepsResponseSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for target relabel steps endpoint.'),
  ),
  v.metadata({ ref: 'TargetRelabelStepsOutputBody' }),
)

export type TargetRelabelStepsOutputBody = v.InferOutput<typeof TargetRelabelStepsOutputBodySchema>

export const RuleGroupSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name of the rule group.')),
      file: v.pipe(v.string(), v.description('File containing the rule group.')),
      rules: v.pipe(
        v.array(v.pipe(v.object({}), v.description('Rule definition.'))),
        v.description('Rules in this group.'),
      ),
      interval: v.pipe(v.number(), v.description('Evaluation interval in seconds.')),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximum number of alerts for this group.'),
      ),
      evaluationTime: v.pipe(
        v.number(),
        v.description('Time taken to evaluate the group in seconds.'),
      ),
      lastEvaluation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the last evaluation.'),
      ),
    }),
    v.description('Rule group information.'),
  ),
  v.metadata({ ref: 'RuleGroup' }),
)

export type RuleGroup = v.InferOutput<typeof RuleGroupSchema>

export const RuleDiscoverySchema = v.pipe(
  v.pipe(
    v.strictObject({
      groups: v.array(RuleGroupSchema),
      groupNextToken: v.optional(
        v.pipe(v.string(), v.description('Pagination token for the next page of groups.')),
      ),
    }),
    v.description('Rule discovery information containing all rule groups.'),
  ),
  v.metadata({ ref: 'RuleDiscovery' }),
)

export type RuleDiscovery = v.InferOutput<typeof RuleDiscoverySchema>

export const RulesOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: RuleDiscoverySchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for rules endpoint.'),
  ),
  v.metadata({ ref: 'RulesOutputBody' }),
)

export type RulesOutputBody = v.InferOutput<typeof RulesOutputBodySchema>

export const AlertSchema = v.pipe(
  v.pipe(
    v.strictObject({
      labels: LabelsSchema,
      annotations: LabelsSchema,
      state: v.pipe(
        v.string(),
        v.description('State of the alert (pending, firing, or inactive).'),
      ),
      value: v.pipe(v.string(), v.description('Value of the alert expression.')),
      activeAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the alert became active.'),
        ),
      ),
      keepFiringSince: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp since the alert has been kept firing.'),
        ),
      ),
    }),
    v.description('Alert information.'),
  ),
  v.metadata({ ref: 'Alert' }),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const AlertDiscoverySchema = v.pipe(
  v.pipe(
    v.strictObject({ alerts: v.array(AlertSchema) }),
    v.description('Alert discovery information containing all active alerts.'),
  ),
  v.metadata({ ref: 'AlertDiscovery' }),
)

export type AlertDiscovery = v.InferOutput<typeof AlertDiscoverySchema>

export const AlertsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: AlertDiscoverySchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for alerts endpoint.'),
  ),
  v.metadata({ ref: 'AlertsOutputBody' }),
)

export type AlertsOutputBody = v.InferOutput<typeof AlertsOutputBodySchema>

export const AlertmanagerTargetSchema = v.pipe(
  v.pipe(
    v.strictObject({ url: v.pipe(v.string(), v.description('URL of the Alertmanager instance.')) }),
    v.description('Alertmanager target information.'),
  ),
  v.metadata({ ref: 'AlertmanagerTarget' }),
)

export type AlertmanagerTarget = v.InferOutput<typeof AlertmanagerTargetSchema>

export const AlertmanagerDiscoverySchema = v.pipe(
  v.pipe(
    v.strictObject({
      activeAlertmanagers: v.array(AlertmanagerTargetSchema),
      droppedAlertmanagers: v.array(AlertmanagerTargetSchema),
    }),
    v.description('Alertmanager discovery information including active and dropped instances.'),
  ),
  v.metadata({ ref: 'AlertmanagerDiscovery' }),
)

export type AlertmanagerDiscovery = v.InferOutput<typeof AlertmanagerDiscoverySchema>

export const AlertmanagersOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: AlertmanagerDiscoverySchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for alertmanagers endpoint.'),
  ),
  v.metadata({ ref: 'AlertmanagersOutputBody' }),
)

export type AlertmanagersOutputBody = v.InferOutput<typeof AlertmanagersOutputBodySchema>

export const StatusConfigDataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      yaml: v.pipe(v.string(), v.description('Prometheus configuration in YAML format.')),
    }),
    v.description('Prometheus configuration.'),
  ),
  v.metadata({ ref: 'StatusConfigData' }),
)

export type StatusConfigData = v.InferOutput<typeof StatusConfigDataSchema>

export const StatusConfigOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: StatusConfigDataSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for status config endpoint.'),
  ),
  v.metadata({ ref: 'StatusConfigOutputBody' }),
)

export type StatusConfigOutputBody = v.InferOutput<typeof StatusConfigOutputBodySchema>

export const RuntimeInfoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      CWD: v.string(),
      hostname: v.string(),
      serverTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      reloadConfigSuccess: v.boolean(),
      lastConfigTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      corruptionCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      goroutineCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      GOMAXPROCS: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      GOMEMLIMIT: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      GOGC: v.string(),
      GODEBUG: v.string(),
      storageRetention: v.string(),
    }),
    v.description('Prometheus runtime information.'),
  ),
  v.metadata({ ref: 'RuntimeInfo' }),
)

export type RuntimeInfo = v.InferOutput<typeof RuntimeInfoSchema>

export const StatusRuntimeInfoOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: RuntimeInfoSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for status runtime info endpoint.'),
  ),
  v.metadata({ ref: 'StatusRuntimeInfoOutputBody' }),
)

export type StatusRuntimeInfoOutputBody = v.InferOutput<typeof StatusRuntimeInfoOutputBodySchema>

export const PrometheusVersionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.string(),
      revision: v.string(),
      branch: v.string(),
      buildUser: v.string(),
      buildDate: v.string(),
      goVersion: v.string(),
    }),
    v.description('Prometheus version information.'),
  ),
  v.metadata({ ref: 'PrometheusVersion' }),
)

export type PrometheusVersion = v.InferOutput<typeof PrometheusVersionSchema>

export const StatusBuildInfoOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: PrometheusVersionSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for status build info endpoint.'),
  ),
  v.metadata({ ref: 'StatusBuildInfoOutputBody' }),
)

export type StatusBuildInfoOutputBody = v.InferOutput<typeof StatusBuildInfoOutputBodySchema>

export const StatusFlagsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.record(v.string(), v.string()),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for status flags endpoint.'),
  ),
  v.metadata({ ref: 'StatusFlagsOutputBody' }),
)

export type StatusFlagsOutputBody = v.InferOutput<typeof StatusFlagsOutputBodySchema>

export const HeadStatsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      numSeries: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      numLabelPairs: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      chunkCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      minTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    v.description('TSDB head statistics.'),
  ),
  v.metadata({ ref: 'HeadStats' }),
)

export type HeadStats = v.InferOutput<typeof HeadStatsSchema>

export const TSDBStatSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.string(),
      value: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    v.description('TSDB statistic.'),
  ),
  v.metadata({ ref: 'TSDBStat' }),
)

export type TSDBStat = v.InferOutput<typeof TSDBStatSchema>

export const TSDBStatusSchema = v.pipe(
  v.pipe(
    v.strictObject({
      headStats: HeadStatsSchema,
      seriesCountByMetricName: v.array(TSDBStatSchema),
      labelValueCountByLabelName: v.array(TSDBStatSchema),
      memoryInBytesByLabelName: v.array(TSDBStatSchema),
      seriesCountByLabelValuePair: v.array(TSDBStatSchema),
    }),
    v.description('TSDB status information.'),
  ),
  v.metadata({ ref: 'TSDBStatus' }),
)

export type TSDBStatus = v.InferOutput<typeof TSDBStatusSchema>

export const StatusTSDBOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: TSDBStatusSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for status TSDB endpoint.'),
  ),
  v.metadata({ ref: 'StatusTSDBOutputBody' }),
)

export type StatusTSDBOutputBody = v.InferOutput<typeof StatusTSDBOutputBodySchema>

export const BlockDescSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ulid: v.string(),
      minTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    v.description('Block descriptor.'),
  ),
  v.metadata({ ref: 'BlockDesc' }),
)

export type BlockDesc = v.InferOutput<typeof BlockDescSchema>

export const BlockStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        numSamples: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        numSeries: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        numChunks: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        numTombstones: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        numFloatSamples: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        numHistogramSamples: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.description('Block statistics.'),
  ),
  v.metadata({ ref: 'BlockStats' }),
)

export type BlockStats = v.InferOutput<typeof BlockStatsSchema>

export const BlockMetaCompactionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      level: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sources: v.optional(v.array(v.string())),
      parents: v.optional(v.array(BlockDescSchema)),
      failed: v.optional(v.boolean()),
      deletable: v.optional(v.boolean()),
      hints: v.optional(v.array(v.string())),
    }),
    v.description('Block compaction metadata.'),
  ),
  v.metadata({ ref: 'BlockMetaCompaction' }),
)

export type BlockMetaCompaction = v.InferOutput<typeof BlockMetaCompactionSchema>

export const BlockMetaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ulid: v.string(),
      minTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stats: v.optional(BlockStatsSchema),
      compaction: BlockMetaCompactionSchema,
      version: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    v.description('Block metadata.'),
  ),
  v.metadata({ ref: 'BlockMeta' }),
)

export type BlockMeta = v.InferOutput<typeof BlockMetaSchema>

export const StatusTSDBBlocksDataSchema = v.pipe(
  v.pipe(
    v.strictObject({ blocks: v.array(BlockMetaSchema) }),
    v.description('TSDB blocks information.'),
  ),
  v.metadata({ ref: 'StatusTSDBBlocksData' }),
)

export type StatusTSDBBlocksData = v.InferOutput<typeof StatusTSDBBlocksDataSchema>

export const StatusTSDBBlocksOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: StatusTSDBBlocksDataSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for status TSDB blocks endpoint.'),
  ),
  v.metadata({ ref: 'StatusTSDBBlocksOutputBody' }),
)

export type StatusTSDBBlocksOutputBody = v.InferOutput<typeof StatusTSDBBlocksOutputBodySchema>

export const StatusWALReplayDataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      min: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      max: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      current: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    v.description('WAL replay status.'),
  ),
  v.metadata({ ref: 'StatusWALReplayData' }),
)

export type StatusWALReplayData = v.InferOutput<typeof StatusWALReplayDataSchema>

export const StatusWALReplayOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: StatusWALReplayDataSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for status WAL replay endpoint.'),
  ),
  v.metadata({ ref: 'StatusWALReplayOutputBody' }),
)

export type StatusWALReplayOutputBody = v.InferOutput<typeof StatusWALReplayOutputBodySchema>

export const StatusSelfMetricsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.any(),
        v.description('Response data (structure varies by endpoint).'),
        v.metadata({ examples: [{ result: 'ok' }] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Generic response body.'),
  ),
  v.metadata({ ref: 'StatusSelfMetricsOutputBody' }),
)

export type StatusSelfMetricsOutputBody = v.InferOutput<typeof StatusSelfMetricsOutputBodySchema>

export const DeleteSeriesOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body containing only status.'),
  ),
  v.metadata({ ref: 'DeleteSeriesOutputBody' }),
)

export type DeleteSeriesOutputBody = v.InferOutput<typeof DeleteSeriesOutputBodySchema>

export const CleanTombstonesOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body containing only status.'),
  ),
  v.metadata({ ref: 'CleanTombstonesOutputBody' }),
)

export type CleanTombstonesOutputBody = v.InferOutput<typeof CleanTombstonesOutputBodySchema>

export const DataStructSchema = v.pipe(
  v.pipe(
    v.strictObject({ name: v.string() }),
    v.description('Generic data structure with a name field.'),
  ),
  v.metadata({ ref: 'DataStruct' }),
)

export type DataStruct = v.InferOutput<typeof DataStructSchema>

export const SnapshotOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: DataStructSchema,
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body for snapshot endpoint.'),
  ),
  v.metadata({ ref: 'SnapshotOutputBody' }),
)

export type SnapshotOutputBody = v.InferOutput<typeof SnapshotOutputBodySchema>

export const NotificationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      text: v.string(),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      active: v.boolean(),
    }),
    v.description('Server notification.'),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationsOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.array(NotificationSchema),
        v.metadata({
          examples: [
            [{ active: true, date: '2023-07-21T20:00:00.000Z', text: 'Server is running' }],
          ],
        }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Response body with an array of notifications.'),
  ),
  v.metadata({ ref: 'NotificationsOutputBody' }),
)

export type NotificationsOutputBody = v.InferOutput<typeof NotificationsOutputBodySchema>

export const FeaturesOutputBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['success', 'error']),
        v.description('Response status.'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.any(),
        v.description('Response data (structure varies by endpoint).'),
        v.metadata({ examples: [{ result: 'ok' }] }),
      ),
      warnings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were warnings while executing the request. There will still be data in the data field.',
          ),
        ),
      ),
      infos: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Only set if there were info-level annotations while executing the request.',
          ),
        ),
      ),
    }),
    v.description('Generic response body.'),
  ),
  v.metadata({ ref: 'FeaturesOutputBody' }),
)

export type FeaturesOutputBody = v.InferOutput<typeof FeaturesOutputBodySchema>
