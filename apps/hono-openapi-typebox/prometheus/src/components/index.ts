import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    errorType: Type.String({ description: 'Type of error that occurred.', examples: ['bad_data'] }),
    error: Type.String({
      description: 'Human-readable error message.',
      examples: ['invalid parameter'],
    }),
  },
  { ref: 'Error', additionalProperties: false, description: 'Error response.' },
)

export type Error = Static<typeof ErrorSchema>

export const LabelsSchema = Type.Any({
  ref: 'Labels',
  description: 'Label set represented as a key-value map.',
})

export type Labels = Static<typeof LabelsSchema>

export const FloatSampleSchema = Type.Object(
  {
    metric: LabelsSchema,
    value: Type.Array(Type.Union([Type.Number(), Type.String()]), {
      minItems: 2,
      maxItems: 2,
      description: 'Timestamp and float value as [unixTimestamp, stringValue].',
      examples: [[1767436620, '1']],
    }),
  },
  { ref: 'FloatSample', additionalProperties: false, description: 'A sample with a float value.' },
)

export type FloatSample = Static<typeof FloatSampleSchema>

export const HistogramValueSchema = Type.Object(
  {
    count: Type.String({ description: 'Total count of observations.' }),
    sum: Type.String({ description: 'Sum of all observed values.' }),
    buckets: Type.Optional(
      Type.Array(Type.Array(Type.Union([Type.Number(), Type.String()])), {
        description: 'Histogram buckets as [boundary_rule, lower, upper, count].',
      }),
    ),
  },
  {
    ref: 'HistogramValue',
    additionalProperties: false,
    description: 'Native histogram value representation.',
  },
)

export type HistogramValue = Static<typeof HistogramValueSchema>

export const HistogramSampleSchema = Type.Object(
  {
    metric: LabelsSchema,
    histogram: Type.Array(Type.Union([Type.Number(), HistogramValueSchema]), {
      minItems: 2,
      maxItems: 2,
      description: 'Timestamp and histogram value as [unixTimestamp, histogramObject].',
      examples: [[1767436620, { buckets: [], count: '60', sum: '120' }]],
    }),
  },
  {
    ref: 'HistogramSample',
    additionalProperties: false,
    description: 'A sample with a native histogram value.',
  },
)

export type HistogramSample = Static<typeof HistogramSampleSchema>

export const QueryStatsSchema = Type.Object(
  {
    timings: Type.Optional(
      Type.Object({
        evalTotalTime: Type.Optional(
          Type.Number({ description: 'Total evaluation time in seconds.' }),
        ),
        resultSortTime: Type.Optional(
          Type.Number({ description: 'Time spent sorting results in seconds.' }),
        ),
        queryPreparationTime: Type.Optional(
          Type.Number({ description: 'Query preparation time in seconds.' }),
        ),
        innerEvalTime: Type.Optional(
          Type.Number({ description: 'Inner evaluation time in seconds.' }),
        ),
        execQueueTime: Type.Optional(
          Type.Number({ description: 'Execution queue wait time in seconds.' }),
        ),
        execTotalTime: Type.Optional(
          Type.Number({ description: 'Total execution time in seconds.' }),
        ),
      }),
    ),
    samples: Type.Optional(
      Type.Object({
        totalQueryableSamples: Type.Optional(
          Type.Integer({
            description:
              'Logical underlying sample consumption, including subqueries but excluding their materialized results. Overlapping windows can count the same sample repeatedly.',
          }),
        ),
        peakSamples: Type.Optional(
          Type.Integer({ description: 'Peak number of samples in memory.' }),
        ),
        totalQueryableSamplesPerStep: Type.Optional(
          Type.Array(
            Type.Array(Type.Number(), {
              minItems: 2,
              maxItems: 2,
              description: 'Timestamp and sample count as [timestamp, count].',
            }),
            {
              description:
                'Logical underlying sample consumption per step (only included with stats=all).',
            },
          ),
        ),
        seriesTouched: Type.Optional(
          Type.Integer({
            description:
              'Number of series consumed during execution, summed across selectors. Repeated selectors can count the same series more than once.',
          }),
        ),
        samplesRead: Type.Optional(
          Type.Integer({
            description:
              'Evaluator input samples, counting only new points across overlapping range-vector windows. With query-cost enabled, includes all evaluated subquery steps; otherwise only consumed windows. Not physical storage I/O.',
          }),
        ),
        samplesReadPerStep: Type.Optional(
          Type.Array(
            Type.Array(Type.Number(), {
              minItems: 2,
              maxItems: 2,
              description: 'Timestamp and sample count as [timestamp, count].',
            }),
            {
              description:
                'Samples read per step (only included with stats=all when per-step stats enabled).',
            },
          ),
        ),
      }),
    ),
  },
  {
    ref: 'QueryStats',
    description:
      'Query execution statistics (included when the stats query parameter is provided).',
  },
)

export type QueryStats = Static<typeof QueryStatsSchema>

export const CostEstimateSchema = Type.Object(
  {
    seriesTouched: Type.Integer({
      description:
        'Estimated series reads, summed across explicit selectors. Shared series may be counted repeatedly; implicit info() reads are omitted with a warning.',
    }),
    samplesRead: Type.Integer({
      description:
        'Storage input in sample units: one per float, weighted by in-memory size for native histograms.',
    }),
  },
  {
    ref: 'CostEstimate',
    additionalProperties: false,
    description:
      'Estimated storage input. Values may overestimate or underestimate actual cost; warnings identify incomplete estimates.',
  },
)

export type CostEstimate = Static<typeof CostEstimateSchema>

export const ActualCostSchema = Type.Object(
  {
    seriesTouched: Type.Integer({
      description:
        'Number of series the query loaded, summed per selector. Series shared between selectors may be counted more than once, so this is an upper bound.',
    }),
    samplesRead: Type.Integer({
      description:
        "Samples read by the evaluator in the engine's sample units; the same quantity as the samplesRead query statistic.",
    }),
    peakSamples: Type.Optional(
      Type.Integer({
        description: 'Highest number of samples held in memory at once. Omitted when zero.',
      }),
    ),
  },
  {
    ref: 'ActualCost',
    additionalProperties: false,
    description: 'Actual resource cost measured while the query executed.',
  },
)

export type ActualCost = Static<typeof ActualCostSchema>

export const QueryCostComparisonSchema = Type.Object(
  { estimated: CostEstimateSchema, actual: ActualCostSchema },
  {
    ref: 'QueryCostComparison',
    additionalProperties: false,
    description:
      'Estimated storage input paired with the actual cost measured during execution. The estimated cost has no peakSamples; the actual cost includes it. Requires the query-cost feature flag (--enable-feature=query-cost).',
  },
)

export type QueryCostComparison = Static<typeof QueryCostComparisonSchema>

export const FloatSeriesSchema = Type.Object(
  {
    metric: LabelsSchema,
    values: Type.Array(
      Type.Array(Type.Union([Type.Number(), Type.String()]), { minItems: 2, maxItems: 2 }),
      { description: 'Array of [timestamp, stringValue] pairs for float values.' },
    ),
  },
  {
    ref: 'FloatSeries',
    additionalProperties: false,
    description: 'A time series with float values.',
  },
)

export type FloatSeries = Static<typeof FloatSeriesSchema>

export const HistogramSeriesSchema = Type.Object(
  {
    metric: LabelsSchema,
    histograms: Type.Array(
      Type.Array(Type.Union([Type.Number(), HistogramValueSchema]), { minItems: 2, maxItems: 2 }),
      { description: 'Array of [timestamp, histogramObject] pairs for histogram values.' },
    ),
  },
  {
    ref: 'HistogramSeries',
    additionalProperties: false,
    description: 'A time series with native histogram values.',
  },
)

export type HistogramSeries = Static<typeof HistogramSeriesSchema>

export const QueryDataSchema = Type.Union(
  [
    Type.Object(
      {
        resultType: Type.Literal('vector'),
        result: Type.Array(Type.Union([FloatSampleSchema, HistogramSampleSchema]), {
          description: 'Array of samples (either float or histogram).',
        }),
        stats: Type.Optional(QueryStatsSchema),
        cost: Type.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        resultType: Type.Literal('matrix'),
        result: Type.Array(Type.Union([FloatSeriesSchema, HistogramSeriesSchema]), {
          description: 'Array of time series (either float or histogram).',
        }),
        stats: Type.Optional(QueryStatsSchema),
        cost: Type.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        resultType: Type.Literal('scalar'),
        result: Type.Array(Type.Union([Type.Number(), Type.String()]), {
          minItems: 2,
          maxItems: 2,
          description: 'Scalar value as [timestamp, stringValue].',
        }),
        stats: Type.Optional(QueryStatsSchema),
        cost: Type.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        resultType: Type.Literal('string'),
        result: Type.Array(Type.String(), {
          minItems: 2,
          maxItems: 2,
          description: 'String value as [timestamp, stringValue].',
        }),
        stats: Type.Optional(QueryStatsSchema),
        cost: Type.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'QueryData',
    description: "Query result data. The structure of 'result' depends on 'resultType'.",
    examples: [
      {
        result: [{ metric: { __name__: 'up', job: 'prometheus' }, value: [1627845600, '1'] }],
        resultType: 'vector',
      },
    ],
  },
)

export type QueryData = Static<typeof QueryDataSchema>

export const QueryOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: QueryDataSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'QueryOutputBody',
    additionalProperties: false,
    description: 'Response body for instant query.',
  },
)

export type QueryOutputBody = Static<typeof QueryOutputBodySchema>

export const QueryRangeOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: QueryDataSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'QueryRangeOutputBody',
    additionalProperties: false,
    description: 'Response body for range query.',
  },
)

export type QueryRangeOutputBody = Static<typeof QueryRangeOutputBodySchema>

export const QueryPostInputBodySchema = Type.Object(
  {
    query: Type.String({
      description: 'Form field: The PromQL query to execute.',
      examples: ['up'],
    }),
    time: Type.Optional(
      Type.String({
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
        examples: ['2023-07-21T20:10:51.781Z'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description: 'Form field: The maximum number of metrics to return.',
        examples: [100],
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      }),
    ),
    lookback_delta: Type.Optional(
      Type.String({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      }),
    ),
    stats: Type.Optional(
      Type.String({
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
        examples: ['all'],
      }),
    ),
    cost: Type.Optional(
      Type.Boolean({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      }),
    ),
    max_series: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      }),
    ),
    max_samples_read: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      }),
    ),
    max_query_duration: Type.Optional(
      Type.String({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      }),
    ),
  },
  {
    ref: 'QueryPostInputBody',
    additionalProperties: false,
    description: 'POST request body for instant query.',
  },
)

export type QueryPostInputBody = Static<typeof QueryPostInputBodySchema>

export const QueryRangePostInputBodySchema = Type.Object(
  {
    query: Type.String({
      description: 'Form field: The query to execute.',
      examples: ['rate(http_requests_total[5m])'],
    }),
    start: Type.String({
      description: 'Form field: The start time of the query.',
      examples: ['2023-07-21T20:10:30.781Z'],
    }),
    end: Type.String({
      description: 'Form field: The end time of the query.',
      examples: ['2023-07-21T20:20:30.781Z'],
    }),
    step: Type.String({
      description: 'Form field: The step size of the query.',
      examples: ['15s'],
    }),
    limit: Type.Optional(
      Type.Integer({
        description: 'Form field: The maximum number of metrics to return.',
        examples: [100],
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      }),
    ),
    lookback_delta: Type.Optional(
      Type.String({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      }),
    ),
    stats: Type.Optional(
      Type.String({
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
        examples: ['all'],
      }),
    ),
    cost: Type.Optional(
      Type.Boolean({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      }),
    ),
    max_series: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      }),
    ),
    max_samples_read: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      }),
    ),
    max_query_duration: Type.Optional(
      Type.String({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      }),
    ),
  },
  {
    ref: 'QueryRangePostInputBody',
    additionalProperties: false,
    description: 'POST request body for range query.',
  },
)

export type QueryRangePostInputBody = Static<typeof QueryRangePostInputBodySchema>

export const QueryExemplarsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Any({
      description: 'Response data (structure varies by endpoint).',
      examples: [{ result: 'ok' }],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'QueryExemplarsOutputBody',
    additionalProperties: false,
    description: 'Generic response body.',
  },
)

export type QueryExemplarsOutputBody = Static<typeof QueryExemplarsOutputBodySchema>

export const QueryExemplarsPostInputBodySchema = Type.Object(
  {
    query: Type.String({
      description: 'Form field: The query to execute.',
      examples: ['http_requests_total'],
    }),
    start: Type.Optional(
      Type.String({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:00:00.000Z'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T21:00:00.000Z'],
      }),
    ),
  },
  {
    ref: 'QueryExemplarsPostInputBody',
    additionalProperties: false,
    description: 'POST request body for exemplars query.',
  },
)

export type QueryExemplarsPostInputBody = Static<typeof QueryExemplarsPostInputBodySchema>

export const FormatQueryOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.String({
      description: 'Formatted query string.',
      examples: ['sum by(status) (rate(http_requests_total[5m]))'],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'FormatQueryOutputBody',
    additionalProperties: false,
    description: 'Response body for format query endpoint.',
  },
)

export type FormatQueryOutputBody = Static<typeof FormatQueryOutputBodySchema>

export const FormatQueryPostInputBodySchema = Type.Object(
  {
    query: Type.String({
      description: 'Form field: The query to format.',
      examples: ['sum(rate(http_requests_total[5m])) by (status)'],
    }),
  },
  {
    ref: 'FormatQueryPostInputBody',
    additionalProperties: false,
    description: 'POST request body for format query.',
  },
)

export type FormatQueryPostInputBody = Static<typeof FormatQueryPostInputBodySchema>

export const ParseQueryOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Any({
      description: 'Response data (structure varies by endpoint).',
      examples: [{ result: 'ok' }],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'ParseQueryOutputBody',
    additionalProperties: false,
    description: 'Generic response body.',
  },
)

export type ParseQueryOutputBody = Static<typeof ParseQueryOutputBodySchema>

export const ParseQueryPostInputBodySchema = Type.Object(
  {
    query: Type.String({
      description: 'Form field: The query to parse.',
      examples: ['sum(rate(http_requests_total[5m]))'],
    }),
  },
  {
    ref: 'ParseQueryPostInputBody',
    additionalProperties: false,
    description: 'POST request body for parse query.',
  },
)

export type ParseQueryPostInputBody = Static<typeof ParseQueryPostInputBodySchema>

export const QueryCostDataSchema = Type.Object(
  { estimate: CostEstimateSchema },
  {
    ref: 'QueryCostData',
    additionalProperties: false,
    description: 'Estimated cost of a query computed without executing it.',
  },
)

export type QueryCostData = Static<typeof QueryCostDataSchema>

export const QueryCostOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: QueryCostDataSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'QueryCostOutputBody',
    additionalProperties: false,
    description: 'Response body for query cost estimation.',
  },
)

export type QueryCostOutputBody = Static<typeof QueryCostOutputBodySchema>

export const QueryCostPostInputBodySchema = Type.Object(
  {
    query: Type.String({
      description: 'Form field: The PromQL query to estimate.',
      examples: ['up'],
    }),
    time: Type.Optional(
      Type.String({
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
        examples: ['2023-07-21T20:10:51.781Z'],
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      }),
    ),
    lookback_delta: Type.Optional(
      Type.String({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
        examples: [100],
      }),
    ),
    stats: Type.Optional(
      Type.String({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
        examples: ['all'],
      }),
    ),
    cost: Type.Optional(
      Type.Boolean({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      }),
    ),
    max_series: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      }),
    ),
    max_samples_read: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      }),
    ),
    max_query_duration: Type.Optional(
      Type.String({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      }),
    ),
  },
  {
    ref: 'QueryCostPostInputBody',
    additionalProperties: false,
    description: 'POST request body for instant query cost estimation.',
  },
)

export type QueryCostPostInputBody = Static<typeof QueryCostPostInputBodySchema>

export const QueryRangeCostPostInputBodySchema = Type.Object(
  {
    query: Type.String({
      description: 'Form field: The PromQL query to estimate.',
      examples: ['rate(http_requests_total[5m])'],
    }),
    start: Type.String({
      description: 'Form field: The start time of the query.',
      examples: ['2023-07-21T20:10:30.781Z'],
    }),
    end: Type.String({
      description: 'Form field: The end time of the query.',
      examples: ['2023-07-21T20:20:30.781Z'],
    }),
    step: Type.String({
      description: 'Form field: The step size of the query.',
      examples: ['15s'],
    }),
    timeout: Type.Optional(
      Type.String({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      }),
    ),
    lookback_delta: Type.Optional(
      Type.String({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
        examples: [100],
      }),
    ),
    stats: Type.Optional(
      Type.String({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
        examples: ['all'],
      }),
    ),
    cost: Type.Optional(
      Type.Boolean({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      }),
    ),
    max_series: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      }),
    ),
    max_samples_read: Type.Optional(
      Type.Integer({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      }),
    ),
    max_query_duration: Type.Optional(
      Type.String({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      }),
    ),
  },
  {
    ref: 'QueryRangeCostPostInputBody',
    additionalProperties: false,
    description: 'POST request body for range query cost estimation.',
  },
)

export type QueryRangeCostPostInputBody = Static<typeof QueryRangeCostPostInputBodySchema>

export const LabelsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Array(Type.String(), { examples: [['__name__', 'job', 'instance']] }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'LabelsOutputBody',
    additionalProperties: false,
    description: 'Response body with an array of strings.',
  },
)

export type LabelsOutputBody = Static<typeof LabelsOutputBodySchema>

export const LabelsPostInputBodySchema = Type.Object(
  {
    start: Type.Optional(
      Type.String({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:00:00.000Z'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T21:00:00.000Z'],
      }),
    ),
    'match[]': Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Form field: Series selector argument that selects the series from which to read the label names.',
        examples: [['{job="prometheus"}']],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description: 'Form field: The maximum number of label names to return.',
        examples: [100],
      }),
    ),
  },
  {
    ref: 'LabelsPostInputBody',
    additionalProperties: false,
    description: 'POST request body for labels query.',
  },
)

export type LabelsPostInputBody = Static<typeof LabelsPostInputBodySchema>

export const LabelValuesOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Array(Type.String(), { examples: [['__name__', 'job', 'instance']] }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'LabelValuesOutputBody',
    additionalProperties: false,
    description: 'Response body with an array of strings.',
  },
)

export type LabelValuesOutputBody = Static<typeof LabelValuesOutputBodySchema>

export const SearchMetricNamesPostInputBodySchema = Type.Object(
  {
    'match[]': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Form field: Series selector argument used to scope metric discovery.',
        examples: [['{job="prometheus"}']],
      }),
    ),
    'search[]': Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Form field: One or more search terms matched against metric names (OR logic).',
        examples: [['http_req']],
      }),
    ),
    search_expr: Type.Optional(
      Type.String({
        description:
          'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        examples: ['http AND NOT bucket'],
      }),
    ),
    fuzz_threshold: Type.Optional(
      Type.Integer({
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        examples: [80],
      }),
    ),
    fuzz_alg: Type.Optional(
      Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        examples: ['subsequence'],
      }),
    ),
    case_sensitive: Type.Optional(
      Type.Boolean({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: Type.Optional(
      Type.Union([Type.Literal('alpha'), Type.Literal('score')], {
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        examples: ['alpha'],
      }),
    ),
    sort_dir: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('dsc')], {
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        examples: ['asc'],
      }),
    ),
    include_score: Type.Optional(
      Type.Boolean({
        description: 'Form field: Include the relevance score in each result record.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description: 'Form field: The start time of the query.',
        examples: ['2026-01-02T12:37:00.000Z'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Form field: The end time of the query.',
        examples: ['2026-01-02T13:37:00.000Z'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Form field: The maximum number of results to return.',
        examples: [20],
        default: 100,
      }),
    ),
    batch_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        examples: [20],
        default: 100,
      }),
    ),
    cursor: Type.Optional(
      Type.String({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
    include_metadata: Type.Optional(
      Type.Boolean({ description: 'Form field: Include metric metadata in each result.' }),
    ),
  },
  {
    ref: 'SearchMetricNamesPostInputBody',
    additionalProperties: false,
    description: 'POST request body for metric name search.',
  },
)

export type SearchMetricNamesPostInputBody = Static<typeof SearchMetricNamesPostInputBodySchema>

export const SearchLabelNamesPostInputBodySchema = Type.Object(
  {
    'match[]': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Form field: Series selector argument used to scope label discovery.',
        examples: [['{__name__="up"}']],
      }),
    ),
    'search[]': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Form field: One or more search terms matched against label names (OR logic).',
        examples: [['inst']],
      }),
    ),
    search_expr: Type.Optional(
      Type.String({
        description:
          'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        examples: ['inst OR job'],
      }),
    ),
    fuzz_threshold: Type.Optional(
      Type.Integer({
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        examples: [80],
      }),
    ),
    fuzz_alg: Type.Optional(
      Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        examples: ['subsequence'],
      }),
    ),
    case_sensitive: Type.Optional(
      Type.Boolean({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: Type.Optional(
      Type.Union([Type.Literal('alpha'), Type.Literal('score')], {
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        examples: ['alpha'],
      }),
    ),
    sort_dir: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('dsc')], {
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        examples: ['asc'],
      }),
    ),
    include_score: Type.Optional(
      Type.Boolean({
        description: 'Form field: Include the relevance score in each result record.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description: 'Form field: The start time of the query.',
        examples: ['2026-01-02T12:37:00.000Z'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Form field: The end time of the query.',
        examples: ['2026-01-02T13:37:00.000Z'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Form field: The maximum number of results to return.',
        examples: [20],
        default: 100,
      }),
    ),
    batch_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        examples: [20],
        default: 100,
      }),
    ),
    cursor: Type.Optional(
      Type.String({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
  },
  {
    ref: 'SearchLabelNamesPostInputBody',
    additionalProperties: false,
    description: 'POST request body for label name search.',
  },
)

export type SearchLabelNamesPostInputBody = Static<typeof SearchLabelNamesPostInputBodySchema>

export const SearchLabelValuesPostInputBodySchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({
        description:
          'Form field: Label name whose values should be searched. Required unless cursor is set.',
        examples: ['instance'],
      }),
    ),
    'match[]': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Form field: Series selector argument used to scope label value discovery.',
        examples: [['up']],
      }),
    ),
    'search[]': Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Form field: One or more search terms matched against label values (OR logic).',
        examples: [['909']],
      }),
    ),
    search_expr: Type.Optional(
      Type.String({
        description:
          'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        examples: ['909 AND NOT 9091'],
      }),
    ),
    fuzz_threshold: Type.Optional(
      Type.Integer({
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        examples: [80],
      }),
    ),
    fuzz_alg: Type.Optional(
      Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        examples: ['subsequence'],
      }),
    ),
    case_sensitive: Type.Optional(
      Type.Boolean({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: Type.Optional(
      Type.Union([Type.Literal('alpha'), Type.Literal('score')], {
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        examples: ['alpha'],
      }),
    ),
    sort_dir: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('dsc')], {
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        examples: ['asc'],
      }),
    ),
    include_score: Type.Optional(
      Type.Boolean({
        description: 'Form field: Include the relevance score in each result record.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description: 'Form field: The start time of the query.',
        examples: ['2026-01-02T12:37:00.000Z'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Form field: The end time of the query.',
        examples: ['2026-01-02T13:37:00.000Z'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Form field: The maximum number of results to return.',
        examples: [20],
        default: 100,
      }),
    ),
    batch_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        examples: [20],
        default: 100,
      }),
    ),
    cursor: Type.Optional(
      Type.String({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
  },
  {
    ref: 'SearchLabelValuesPostInputBody',
    additionalProperties: false,
    description: 'POST request body for label value search.',
  },
)

export type SearchLabelValuesPostInputBody = Static<typeof SearchLabelValuesPostInputBodySchema>

export const SeriesOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Array(LabelsSchema, {
      examples: [[{ __name__: 'up', instance: 'localhost:9090', job: 'prometheus' }]],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'SeriesOutputBody',
    additionalProperties: false,
    description: 'Response body with an array of label sets.',
  },
)

export type SeriesOutputBody = Static<typeof SeriesOutputBodySchema>

export const SeriesPostInputBodySchema = Type.Object(
  {
    start: Type.Optional(
      Type.String({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:00:00.000Z'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T21:00:00.000Z'],
      }),
    ),
    'match[]': Type.Array(Type.String(), {
      description: 'Form field: Series selector argument that selects the series to return.',
      examples: [['{job="prometheus"}']],
    }),
    limit: Type.Optional(
      Type.Integer({
        description: 'Form field: The maximum number of series to return.',
        examples: [100],
      }),
    ),
  },
  {
    ref: 'SeriesPostInputBody',
    additionalProperties: false,
    description: 'POST request body for series query.',
  },
)

export type SeriesPostInputBody = Static<typeof SeriesPostInputBodySchema>

export const MetadataSchema = Type.Object(
  {
    type: Type.String({
      description: 'Metric type (counter, gauge, histogram, summary, or untyped).',
    }),
    unit: Type.String({ description: 'Unit of the metric.' }),
    help: Type.String({ description: 'Help text describing the metric.' }),
  },
  { ref: 'Metadata', additionalProperties: false, description: 'Metric metadata.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const MetadataOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Record(Type.String(), Type.Array(MetadataSchema)),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'MetadataOutputBody',
    additionalProperties: false,
    description: 'Response body for metadata endpoint.',
  },
)

export type MetadataOutputBody = Static<typeof MetadataOutputBodySchema>

export const MetricMetadataSchema = Type.Object(
  {
    target: LabelsSchema,
    metric: Type.Optional(Type.String({ description: 'Metric name.' })),
    type: Type.String({
      description: 'Metric type (counter, gauge, histogram, summary, or untyped).',
    }),
    help: Type.String({ description: 'Help text describing the metric.' }),
    unit: Type.String({ description: 'Unit of the metric.' }),
  },
  { ref: 'MetricMetadata', additionalProperties: false, description: 'Target metric metadata.' },
)

export type MetricMetadata = Static<typeof MetricMetadataSchema>

export const TargetSchema = Type.Object(
  {
    discoveredLabels: LabelsSchema,
    labels: LabelsSchema,
    scrapePool: Type.String({ description: 'Name of the scrape pool.' }),
    scrapeUrl: Type.String({ description: 'URL of the target.' }),
    globalUrl: Type.String({ description: 'Global URL of the target.' }),
    lastError: Type.String({ description: 'Last error message from scraping.' }),
    lastScrape: Type.String({ format: 'date-time', description: 'Timestamp of the last scrape.' }),
    lastScrapeDuration: Type.Number({ description: 'Duration of the last scrape in seconds.' }),
    health: Type.String({ description: 'Health status of the target (up, down, or unknown).' }),
    scrapeInterval: Type.String({ description: 'Scrape interval for this target.' }),
    scrapeTimeout: Type.String({ description: 'Scrape timeout for this target.' }),
  },
  { ref: 'Target', additionalProperties: false, description: 'Scrape target information.' },
)

export type Target = Static<typeof TargetSchema>

export const DroppedTargetSchema = Type.Object(
  {
    discoveredLabels: LabelsSchema,
    scrapePool: Type.String({ description: 'Name of the scrape pool.' }),
  },
  { ref: 'DroppedTarget', additionalProperties: false, description: 'Dropped target information.' },
)

export type DroppedTarget = Static<typeof DroppedTargetSchema>

export const TargetDiscoverySchema = Type.Object(
  {
    activeTargets: Type.Array(TargetSchema),
    droppedTargets: Type.Array(DroppedTargetSchema),
    droppedTargetCounts: Type.Record(Type.String(), Type.Integer()),
  },
  {
    ref: 'TargetDiscovery',
    additionalProperties: false,
    description: 'Target discovery information including active and dropped targets.',
  },
)

export type TargetDiscovery = Static<typeof TargetDiscoverySchema>

export const TargetsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: TargetDiscoverySchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'TargetsOutputBody',
    additionalProperties: false,
    description: 'Response body for targets endpoint.',
  },
)

export type TargetsOutputBody = Static<typeof TargetsOutputBodySchema>

export const TargetMetadataOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Array(MetricMetadataSchema, {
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
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'TargetMetadataOutputBody',
    additionalProperties: false,
    description: 'Response body with an array of metric metadata.',
  },
)

export type TargetMetadataOutputBody = Static<typeof TargetMetadataOutputBodySchema>

export const ScrapePoolsDiscoverySchema = Type.Object(
  { scrapePools: Type.Array(Type.String()) },
  {
    ref: 'ScrapePoolsDiscovery',
    additionalProperties: false,
    description: 'List of all configured scrape pools.',
  },
)

export type ScrapePoolsDiscovery = Static<typeof ScrapePoolsDiscoverySchema>

export const ScrapePoolsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: ScrapePoolsDiscoverySchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'ScrapePoolsOutputBody',
    additionalProperties: false,
    description: 'Response body for scrape pools endpoint.',
  },
)

export type ScrapePoolsOutputBody = Static<typeof ScrapePoolsOutputBodySchema>

export const ScrapePoolConfigDataSchema = Type.Object(
  { yaml: Type.String({ description: 'Effective scrape pool configuration in YAML format.' }) },
  {
    ref: 'ScrapePoolConfigData',
    additionalProperties: false,
    description: 'Effective configuration for a scrape pool.',
  },
)

export type ScrapePoolConfigData = Static<typeof ScrapePoolConfigDataSchema>

export const ScrapePoolConfigOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: ScrapePoolConfigDataSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'ScrapePoolConfigOutputBody',
    additionalProperties: false,
    description: 'Response body for scrape pool config endpoint.',
  },
)

export type ScrapePoolConfigOutputBody = Static<typeof ScrapePoolConfigOutputBodySchema>

export const ConfigSchema = Type.Object(
  {
    source_labels: Type.Optional(
      Type.Array(Type.String(), { description: 'Source labels for relabeling.' }),
    ),
    separator: Type.Optional(Type.String({ description: 'Separator for source label values.' })),
    regex: Type.Optional(Type.String({ description: 'Regular expression for matching.' })),
    modulus: Type.Optional(Type.Integer({ description: 'Modulus for hash-based relabeling.' })),
    target_label: Type.Optional(Type.String({ description: 'Target label name.' })),
    replacement: Type.Optional(Type.String({ description: 'Replacement value.' })),
    action: Type.Optional(Type.String({ description: 'Relabel action.' })),
  },
  { ref: 'Config', additionalProperties: false, description: 'Relabel configuration.' },
)

export type Config = Static<typeof ConfigSchema>

export const RelabelStepSchema = Type.Object(
  { rule: ConfigSchema, output: LabelsSchema, keep: Type.Boolean() },
  {
    ref: 'RelabelStep',
    additionalProperties: false,
    description: 'Relabel step showing the rule, output, and whether the target was kept.',
  },
)

export type RelabelStep = Static<typeof RelabelStepSchema>

export const RelabelStepsResponseSchema = Type.Object(
  { steps: Type.Array(RelabelStepSchema) },
  {
    ref: 'RelabelStepsResponse',
    additionalProperties: false,
    description: 'Relabeling steps response.',
  },
)

export type RelabelStepsResponse = Static<typeof RelabelStepsResponseSchema>

export const TargetRelabelStepsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: RelabelStepsResponseSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'TargetRelabelStepsOutputBody',
    additionalProperties: false,
    description: 'Response body for target relabel steps endpoint.',
  },
)

export type TargetRelabelStepsOutputBody = Static<typeof TargetRelabelStepsOutputBodySchema>

export const RuleGroupSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the rule group.' }),
    file: Type.String({ description: 'File containing the rule group.' }),
    rules: Type.Array(Type.Object({}, { description: 'Rule definition.' }), {
      description: 'Rules in this group.',
    }),
    interval: Type.Number({ description: 'Evaluation interval in seconds.' }),
    limit: Type.Integer({ description: 'Maximum number of alerts for this group.' }),
    evaluationTime: Type.Number({ description: 'Time taken to evaluate the group in seconds.' }),
    lastEvaluation: Type.String({
      format: 'date-time',
      description: 'Timestamp of the last evaluation.',
    }),
  },
  { ref: 'RuleGroup', additionalProperties: false, description: 'Rule group information.' },
)

export type RuleGroup = Static<typeof RuleGroupSchema>

export const RuleDiscoverySchema = Type.Object(
  {
    groups: Type.Array(RuleGroupSchema),
    groupNextToken: Type.Optional(
      Type.String({ description: 'Pagination token for the next page of groups.' }),
    ),
  },
  {
    ref: 'RuleDiscovery',
    additionalProperties: false,
    description: 'Rule discovery information containing all rule groups.',
  },
)

export type RuleDiscovery = Static<typeof RuleDiscoverySchema>

export const RulesOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: RuleDiscoverySchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'RulesOutputBody',
    additionalProperties: false,
    description: 'Response body for rules endpoint.',
  },
)

export type RulesOutputBody = Static<typeof RulesOutputBodySchema>

export const AlertSchema = Type.Object(
  {
    labels: LabelsSchema,
    annotations: LabelsSchema,
    state: Type.String({ description: 'State of the alert (pending, firing, or inactive).' }),
    value: Type.String({ description: 'Value of the alert expression.' }),
    activeAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when the alert became active.' }),
    ),
    keepFiringSince: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp since the alert has been kept firing.',
      }),
    ),
  },
  { ref: 'Alert', additionalProperties: false, description: 'Alert information.' },
)

export type Alert = Static<typeof AlertSchema>

export const AlertDiscoverySchema = Type.Object(
  { alerts: Type.Array(AlertSchema) },
  {
    ref: 'AlertDiscovery',
    additionalProperties: false,
    description: 'Alert discovery information containing all active alerts.',
  },
)

export type AlertDiscovery = Static<typeof AlertDiscoverySchema>

export const AlertsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: AlertDiscoverySchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'AlertsOutputBody',
    additionalProperties: false,
    description: 'Response body for alerts endpoint.',
  },
)

export type AlertsOutputBody = Static<typeof AlertsOutputBodySchema>

export const AlertmanagerTargetSchema = Type.Object(
  { url: Type.String({ description: 'URL of the Alertmanager instance.' }) },
  {
    ref: 'AlertmanagerTarget',
    additionalProperties: false,
    description: 'Alertmanager target information.',
  },
)

export type AlertmanagerTarget = Static<typeof AlertmanagerTargetSchema>

export const AlertmanagerDiscoverySchema = Type.Object(
  {
    activeAlertmanagers: Type.Array(AlertmanagerTargetSchema),
    droppedAlertmanagers: Type.Array(AlertmanagerTargetSchema),
  },
  {
    ref: 'AlertmanagerDiscovery',
    additionalProperties: false,
    description: 'Alertmanager discovery information including active and dropped instances.',
  },
)

export type AlertmanagerDiscovery = Static<typeof AlertmanagerDiscoverySchema>

export const AlertmanagersOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: AlertmanagerDiscoverySchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'AlertmanagersOutputBody',
    additionalProperties: false,
    description: 'Response body for alertmanagers endpoint.',
  },
)

export type AlertmanagersOutputBody = Static<typeof AlertmanagersOutputBodySchema>

export const StatusConfigDataSchema = Type.Object(
  { yaml: Type.String({ description: 'Prometheus configuration in YAML format.' }) },
  {
    ref: 'StatusConfigData',
    additionalProperties: false,
    description: 'Prometheus configuration.',
  },
)

export type StatusConfigData = Static<typeof StatusConfigDataSchema>

export const StatusConfigOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: StatusConfigDataSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusConfigOutputBody',
    additionalProperties: false,
    description: 'Response body for status config endpoint.',
  },
)

export type StatusConfigOutputBody = Static<typeof StatusConfigOutputBodySchema>

export const RuntimeInfoSchema = Type.Object(
  {
    startTime: Type.String({ format: 'date-time' }),
    CWD: Type.String(),
    hostname: Type.String(),
    serverTime: Type.String({ format: 'date-time' }),
    reloadConfigSuccess: Type.Boolean(),
    lastConfigTime: Type.String({ format: 'date-time' }),
    corruptionCount: Type.Integer(),
    goroutineCount: Type.Integer(),
    GOMAXPROCS: Type.Integer(),
    GOMEMLIMIT: Type.Integer(),
    GOGC: Type.String(),
    GODEBUG: Type.String(),
    storageRetention: Type.String(),
  },
  {
    ref: 'RuntimeInfo',
    additionalProperties: false,
    description: 'Prometheus runtime information.',
  },
)

export type RuntimeInfo = Static<typeof RuntimeInfoSchema>

export const StatusRuntimeInfoOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: RuntimeInfoSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusRuntimeInfoOutputBody',
    additionalProperties: false,
    description: 'Response body for status runtime info endpoint.',
  },
)

export type StatusRuntimeInfoOutputBody = Static<typeof StatusRuntimeInfoOutputBodySchema>

export const PrometheusVersionSchema = Type.Object(
  {
    version: Type.String(),
    revision: Type.String(),
    branch: Type.String(),
    buildUser: Type.String(),
    buildDate: Type.String(),
    goVersion: Type.String(),
  },
  {
    ref: 'PrometheusVersion',
    additionalProperties: false,
    description: 'Prometheus version information.',
  },
)

export type PrometheusVersion = Static<typeof PrometheusVersionSchema>

export const StatusBuildInfoOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: PrometheusVersionSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusBuildInfoOutputBody',
    additionalProperties: false,
    description: 'Response body for status build info endpoint.',
  },
)

export type StatusBuildInfoOutputBody = Static<typeof StatusBuildInfoOutputBodySchema>

export const StatusFlagsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Record(Type.String(), Type.String()),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusFlagsOutputBody',
    additionalProperties: false,
    description: 'Response body for status flags endpoint.',
  },
)

export type StatusFlagsOutputBody = Static<typeof StatusFlagsOutputBodySchema>

export const HeadStatsSchema = Type.Object(
  {
    numSeries: Type.Integer(),
    numLabelPairs: Type.Integer(),
    chunkCount: Type.Integer(),
    minTime: Type.Integer(),
    maxTime: Type.Integer(),
  },
  { ref: 'HeadStats', additionalProperties: false, description: 'TSDB head statistics.' },
)

export type HeadStats = Static<typeof HeadStatsSchema>

export const TSDBStatSchema = Type.Object(
  { name: Type.String(), value: Type.Integer() },
  { ref: 'TSDBStat', additionalProperties: false, description: 'TSDB statistic.' },
)

export type TSDBStat = Static<typeof TSDBStatSchema>

export const TSDBStatusSchema = Type.Object(
  {
    headStats: HeadStatsSchema,
    seriesCountByMetricName: Type.Array(TSDBStatSchema),
    labelValueCountByLabelName: Type.Array(TSDBStatSchema),
    memoryInBytesByLabelName: Type.Array(TSDBStatSchema),
    seriesCountByLabelValuePair: Type.Array(TSDBStatSchema),
  },
  { ref: 'TSDBStatus', additionalProperties: false, description: 'TSDB status information.' },
)

export type TSDBStatus = Static<typeof TSDBStatusSchema>

export const StatusTSDBOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: TSDBStatusSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusTSDBOutputBody',
    additionalProperties: false,
    description: 'Response body for status TSDB endpoint.',
  },
)

export type StatusTSDBOutputBody = Static<typeof StatusTSDBOutputBodySchema>

export const BlockDescSchema = Type.Object(
  { ulid: Type.String(), minTime: Type.Integer(), maxTime: Type.Integer() },
  { ref: 'BlockDesc', additionalProperties: false, description: 'Block descriptor.' },
)

export type BlockDesc = Static<typeof BlockDescSchema>

export const BlockStatsSchema = Type.Object(
  {
    numSamples: Type.Optional(Type.Integer()),
    numSeries: Type.Optional(Type.Integer()),
    numChunks: Type.Optional(Type.Integer()),
    numTombstones: Type.Optional(Type.Integer()),
    numFloatSamples: Type.Optional(Type.Integer()),
    numHistogramSamples: Type.Optional(Type.Integer()),
  },
  { ref: 'BlockStats', additionalProperties: false, description: 'Block statistics.' },
)

export type BlockStats = Static<typeof BlockStatsSchema>

export const BlockMetaCompactionSchema = Type.Object(
  {
    level: Type.Integer(),
    sources: Type.Optional(Type.Array(Type.String())),
    parents: Type.Optional(Type.Array(BlockDescSchema)),
    failed: Type.Optional(Type.Boolean()),
    deletable: Type.Optional(Type.Boolean()),
    hints: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'BlockMetaCompaction',
    additionalProperties: false,
    description: 'Block compaction metadata.',
  },
)

export type BlockMetaCompaction = Static<typeof BlockMetaCompactionSchema>

export const BlockMetaSchema = Type.Object(
  {
    ulid: Type.String(),
    minTime: Type.Integer(),
    maxTime: Type.Integer(),
    stats: Type.Optional(BlockStatsSchema),
    compaction: BlockMetaCompactionSchema,
    version: Type.Integer(),
  },
  { ref: 'BlockMeta', additionalProperties: false, description: 'Block metadata.' },
)

export type BlockMeta = Static<typeof BlockMetaSchema>

export const StatusTSDBBlocksDataSchema = Type.Object(
  { blocks: Type.Array(BlockMetaSchema) },
  {
    ref: 'StatusTSDBBlocksData',
    additionalProperties: false,
    description: 'TSDB blocks information.',
  },
)

export type StatusTSDBBlocksData = Static<typeof StatusTSDBBlocksDataSchema>

export const StatusTSDBBlocksOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: StatusTSDBBlocksDataSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusTSDBBlocksOutputBody',
    additionalProperties: false,
    description: 'Response body for status TSDB blocks endpoint.',
  },
)

export type StatusTSDBBlocksOutputBody = Static<typeof StatusTSDBBlocksOutputBodySchema>

export const StatusWALReplayDataSchema = Type.Object(
  { min: Type.Integer(), max: Type.Integer(), current: Type.Integer() },
  { ref: 'StatusWALReplayData', additionalProperties: false, description: 'WAL replay status.' },
)

export type StatusWALReplayData = Static<typeof StatusWALReplayDataSchema>

export const StatusWALReplayOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: StatusWALReplayDataSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusWALReplayOutputBody',
    additionalProperties: false,
    description: 'Response body for status WAL replay endpoint.',
  },
)

export type StatusWALReplayOutputBody = Static<typeof StatusWALReplayOutputBodySchema>

export const StatusSelfMetricsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Any({
      description: 'Response data (structure varies by endpoint).',
      examples: [{ result: 'ok' }],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'StatusSelfMetricsOutputBody',
    additionalProperties: false,
    description: 'Generic response body.',
  },
)

export type StatusSelfMetricsOutputBody = Static<typeof StatusSelfMetricsOutputBodySchema>

export const DeleteSeriesOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'DeleteSeriesOutputBody',
    additionalProperties: false,
    description: 'Response body containing only status.',
  },
)

export type DeleteSeriesOutputBody = Static<typeof DeleteSeriesOutputBodySchema>

export const CleanTombstonesOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'CleanTombstonesOutputBody',
    additionalProperties: false,
    description: 'Response body containing only status.',
  },
)

export type CleanTombstonesOutputBody = Static<typeof CleanTombstonesOutputBodySchema>

export const DataStructSchema = Type.Object(
  { name: Type.String() },
  {
    ref: 'DataStruct',
    additionalProperties: false,
    description: 'Generic data structure with a name field.',
  },
)

export type DataStruct = Static<typeof DataStructSchema>

export const SnapshotOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: DataStructSchema,
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'SnapshotOutputBody',
    additionalProperties: false,
    description: 'Response body for snapshot endpoint.',
  },
)

export type SnapshotOutputBody = Static<typeof SnapshotOutputBodySchema>

export const NotificationSchema = Type.Object(
  { text: Type.String(), date: Type.String({ format: 'date-time' }), active: Type.Boolean() },
  { ref: 'Notification', additionalProperties: false, description: 'Server notification.' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationsOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Array(NotificationSchema, {
      examples: [[{ active: true, date: '2023-07-21T20:00:00.000Z', text: 'Server is running' }]],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  {
    ref: 'NotificationsOutputBody',
    additionalProperties: false,
    description: 'Response body with an array of notifications.',
  },
)

export type NotificationsOutputBody = Static<typeof NotificationsOutputBodySchema>

export const FeaturesOutputBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'Response status.',
      examples: ['success'],
    }),
    data: Type.Any({
      description: 'Response data (structure varies by endpoint).',
      examples: [{ result: 'ok' }],
    }),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { ref: 'FeaturesOutputBody', additionalProperties: false, description: 'Generic response body.' },
)

export type FeaturesOutputBody = Static<typeof FeaturesOutputBodySchema>
