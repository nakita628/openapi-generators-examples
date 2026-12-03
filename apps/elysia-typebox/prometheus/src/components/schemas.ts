import { t } from 'elysia'

export const ErrorSchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    errorType: t.String({ example: 'bad_data', description: 'Type of error that occurred.' }),
    error: t.String({ example: 'invalid parameter', description: 'Human-readable error message.' }),
  },
  { additionalProperties: false, description: 'Error response.' },
)

export const LabelsSchema = t.Object(
  {},
  { description: 'Label set represented as a key-value map.' },
)

export const FloatSampleSchema = t.Object(
  {
    metric: LabelsSchema,
    value: t.Array(t.Union([t.Number(), t.String()]), {
      minItems: 2,
      maxItems: 2,
      example: [1767436620, '1'],
      description: 'Timestamp and float value as [unixTimestamp, stringValue].',
    }),
  },
  { additionalProperties: false, description: 'A sample with a float value.' },
)

export const HistogramValueSchema = t.Object(
  {
    count: t.String({ description: 'Total count of observations.' }),
    sum: t.String({ description: 'Sum of all observed values.' }),
    buckets: t.Optional(
      t.Array(t.Array(t.Union([t.Number(), t.String()])), {
        description: 'Histogram buckets as [boundary_rule, lower, upper, count].',
      }),
    ),
  },
  { additionalProperties: false, description: 'Native histogram value representation.' },
)

export const HistogramSampleSchema = t.Object(
  {
    metric: LabelsSchema,
    histogram: t.Array(t.Union([t.Number(), HistogramValueSchema]), {
      minItems: 2,
      maxItems: 2,
      example: [1767436620, { buckets: [], count: '60', sum: '120' }],
      description: 'Timestamp and histogram value as [unixTimestamp, histogramObject].',
    }),
  },
  { additionalProperties: false, description: 'A sample with a native histogram value.' },
)

export const QueryStatsSchema = t.Object(
  {
    timings: t.Optional(
      t.Object({
        evalTotalTime: t.Optional(t.Number({ description: 'Total evaluation time in seconds.' })),
        resultSortTime: t.Optional(
          t.Number({ description: 'Time spent sorting results in seconds.' }),
        ),
        queryPreparationTime: t.Optional(
          t.Number({ description: 'Query preparation time in seconds.' }),
        ),
        innerEvalTime: t.Optional(t.Number({ description: 'Inner evaluation time in seconds.' })),
        execQueueTime: t.Optional(
          t.Number({ description: 'Execution queue wait time in seconds.' }),
        ),
        execTotalTime: t.Optional(t.Number({ description: 'Total execution time in seconds.' })),
      }),
    ),
    samples: t.Optional(
      t.Object({
        totalQueryableSamples: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Logical underlying sample consumption, including subqueries but excluding their materialized results. Overlapping windows can count the same sample repeatedly.',
          }),
        ),
        peakSamples: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Peak number of samples in memory.',
          }),
        ),
        totalQueryableSamplesPerStep: t.Optional(
          t.Array(
            t.Array(t.Number(), {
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
        seriesTouched: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Number of series consumed during execution, summed across selectors. Repeated selectors can count the same series more than once.',
          }),
        ),
        samplesRead: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Evaluator input samples, counting only new points across overlapping range-vector windows. With query-cost enabled, includes all evaluated subquery steps; otherwise only consumed windows. Not physical storage I/O.',
          }),
        ),
        samplesReadPerStep: t.Optional(
          t.Array(
            t.Array(t.Number(), {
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
    description:
      'Query execution statistics (included when the stats query parameter is provided).',
  },
)

export const CostEstimateSchema = t.Object(
  {
    seriesTouched: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Estimated series reads, summed across explicit selectors. Shared series may be counted repeatedly; implicit info() reads are omitted with a warning.',
    }),
    samplesRead: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Storage input in sample units: one per float, weighted by in-memory size for native histograms.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Estimated storage input. Values may overestimate or underestimate actual cost; warnings identify incomplete estimates.',
  },
)

export const ActualCostSchema = t.Object(
  {
    seriesTouched: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Number of series the query loaded, summed per selector. Series shared between selectors may be counted more than once, so this is an upper bound.',
    }),
    samplesRead: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Samples read by the evaluator in the engine's sample units; the same quantity as the samplesRead query statistic.",
    }),
    peakSamples: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Highest number of samples held in memory at once. Omitted when zero.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Actual resource cost measured while the query executed.',
  },
)

export const QueryCostComparisonSchema = t.Object(
  { estimated: CostEstimateSchema, actual: ActualCostSchema },
  {
    additionalProperties: false,
    description:
      'Estimated storage input paired with the actual cost measured during execution. The estimated cost has no peakSamples; the actual cost includes it. Requires the query-cost feature flag (--enable-feature=query-cost).',
  },
)

export const FloatSeriesSchema = t.Object(
  {
    metric: LabelsSchema,
    values: t.Array(t.Array(t.Union([t.Number(), t.String()]), { minItems: 2, maxItems: 2 }), {
      description: 'Array of [timestamp, stringValue] pairs for float values.',
    }),
  },
  { additionalProperties: false, description: 'A time series with float values.' },
)

export const HistogramSeriesSchema = t.Object(
  {
    metric: LabelsSchema,
    histograms: t.Array(
      t.Array(t.Union([t.Number(), HistogramValueSchema]), { minItems: 2, maxItems: 2 }),
      { description: 'Array of [timestamp, histogramObject] pairs for histogram values.' },
    ),
  },
  { additionalProperties: false, description: 'A time series with native histogram values.' },
)

export const QueryDataSchema = t.Union(
  [
    t.Object(
      {
        resultType: t.Literal('vector'),
        result: t.Array(t.Union([FloatSampleSchema, HistogramSampleSchema]), {
          description: 'Array of samples (either float or histogram).',
        }),
        stats: t.Optional(QueryStatsSchema),
        cost: t.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        resultType: t.Literal('matrix'),
        result: t.Array(t.Union([FloatSeriesSchema, HistogramSeriesSchema]), {
          description: 'Array of time series (either float or histogram).',
        }),
        stats: t.Optional(QueryStatsSchema),
        cost: t.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        resultType: t.Literal('scalar'),
        result: t.Array(t.Union([t.Number(), t.String()]), {
          minItems: 2,
          maxItems: 2,
          description: 'Scalar value as [timestamp, stringValue].',
        }),
        stats: t.Optional(QueryStatsSchema),
        cost: t.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        resultType: t.Literal('string'),
        result: t.Array(t.String(), {
          minItems: 2,
          maxItems: 2,
          description: 'String value as [timestamp, stringValue].',
        }),
        stats: t.Optional(QueryStatsSchema),
        cost: t.Optional(QueryCostComparisonSchema),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      result: [{ metric: { __name__: 'up', job: 'prometheus' }, value: [1627845600, '1'] }],
      resultType: 'vector',
    },
    description: "Query result data. The structure of 'result' depends on 'resultType'.",
  },
)

export const QueryOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: QueryDataSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for instant query.' },
)

export const QueryRangeOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: QueryDataSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for range query.' },
)

export const QueryPostInputBodySchema = t.Object(
  {
    query: t.String({ example: 'up', description: 'Form field: The PromQL query to execute.' }),
    time: t.Optional(
      t.String({
        example: '2023-07-21T20:10:51.781Z',
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'Form field: The maximum number of metrics to return.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      }),
    ),
    lookback_delta: t.Optional(
      t.String({
        example: '5m',
        description: 'Form field: Override the lookback period for this query (optional).',
      }),
    ),
    stats: t.Optional(
      t.String({
        example: 'all',
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
      }),
    ),
    cost: t.Optional(
      t.Boolean({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      }),
    ),
    max_series: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_samples_read: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_query_duration: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for instant query.' },
)

export const QueryRangePostInputBodySchema = t.Object(
  {
    query: t.String({
      example: 'rate(http_requests_total[5m])',
      description: 'Form field: The query to execute.',
    }),
    start: t.String({
      example: '2023-07-21T20:10:30.781Z',
      description: 'Form field: The start time of the query.',
    }),
    end: t.String({
      example: '2023-07-21T20:20:30.781Z',
      description: 'Form field: The end time of the query.',
    }),
    step: t.String({ example: '15s', description: 'Form field: The step size of the query.' }),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'Form field: The maximum number of metrics to return.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      }),
    ),
    lookback_delta: t.Optional(
      t.String({
        example: '5m',
        description: 'Form field: Override the lookback period for this query (optional).',
      }),
    ),
    stats: t.Optional(
      t.String({
        example: 'all',
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
      }),
    ),
    cost: t.Optional(
      t.Boolean({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      }),
    ),
    max_series: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_samples_read: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_query_duration: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for range query.' },
)

export const QueryExemplarsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Unknown(),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Generic response body.' },
)

export const QueryExemplarsPostInputBodySchema = t.Object(
  {
    query: t.String({
      example: 'http_requests_total',
      description: 'Form field: The query to execute.',
    }),
    start: t.Optional(
      t.String({
        example: '2023-07-21T20:00:00.000Z',
        description: 'Form field: The start time of the query.',
      }),
    ),
    end: t.Optional(
      t.String({
        example: '2023-07-21T21:00:00.000Z',
        description: 'Form field: The end time of the query.',
      }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for exemplars query.' },
)

export const FormatQueryOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.String({
      example: 'sum by(status) (rate(http_requests_total[5m]))',
      description: 'Formatted query string.',
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for format query endpoint.' },
)

export const FormatQueryPostInputBodySchema = t.Object(
  {
    query: t.String({
      example: 'sum(rate(http_requests_total[5m])) by (status)',
      description: 'Form field: The query to format.',
    }),
  },
  { additionalProperties: false, description: 'POST request body for format query.' },
)

export const ParseQueryOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Unknown(),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Generic response body.' },
)

export const ParseQueryPostInputBodySchema = t.Object(
  {
    query: t.String({
      example: 'sum(rate(http_requests_total[5m]))',
      description: 'Form field: The query to parse.',
    }),
  },
  { additionalProperties: false, description: 'POST request body for parse query.' },
)

export const QueryCostDataSchema = t.Object(
  { estimate: CostEstimateSchema },
  {
    additionalProperties: false,
    description: 'Estimated cost of a query computed without executing it.',
  },
)

export const QueryCostOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: QueryCostDataSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for query cost estimation.' },
)

export const QueryCostPostInputBodySchema = t.Object(
  {
    query: t.String({ example: 'up', description: 'Form field: The PromQL query to estimate.' }),
    time: t.Optional(
      t.String({
        example: '2023-07-21T20:10:51.781Z',
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
      }),
    ),
    timeout: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      }),
    ),
    lookback_delta: t.Optional(
      t.String({
        example: '5m',
        description: 'Form field: Override the lookback period for this query (optional).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description:
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
      }),
    ),
    stats: t.Optional(
      t.String({
        example: 'all',
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
      }),
    ),
    cost: t.Optional(
      t.Boolean({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      }),
    ),
    max_series: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_samples_read: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_query_duration: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'POST request body for instant query cost estimation.',
  },
)

export const QueryRangeCostPostInputBodySchema = t.Object(
  {
    query: t.String({
      example: 'rate(http_requests_total[5m])',
      description: 'Form field: The PromQL query to estimate.',
    }),
    start: t.String({
      example: '2023-07-21T20:10:30.781Z',
      description: 'Form field: The start time of the query.',
    }),
    end: t.String({
      example: '2023-07-21T20:20:30.781Z',
      description: 'Form field: The end time of the query.',
    }),
    step: t.String({ example: '15s', description: 'Form field: The step size of the query.' }),
    timeout: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
      }),
    ),
    lookback_delta: t.Optional(
      t.String({
        example: '5m',
        description: 'Form field: Override the lookback period for this query (optional).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description:
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
      }),
    ),
    stats: t.Optional(
      t.String({
        example: 'all',
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
      }),
    ),
    cost: t.Optional(
      t.Boolean({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      }),
    ),
    max_series: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_samples_read: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
      }),
    ),
    max_query_duration: t.Optional(
      t.String({
        example: '30s',
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'POST request body for range query cost estimation.',
  },
)

export const LabelsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Array(t.String(), { example: ['__name__', 'job', 'instance'] }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body with an array of strings.' },
)

export const LabelsPostInputBodySchema = t.Object(
  {
    start: t.Optional(
      t.String({
        example: '2023-07-21T20:00:00.000Z',
        description: 'Form field: The start time of the query.',
      }),
    ),
    end: t.Optional(
      t.String({
        example: '2023-07-21T21:00:00.000Z',
        description: 'Form field: The end time of the query.',
      }),
    ),
    'match[]': t.Optional(
      t.Array(t.String(), {
        example: ['{job="prometheus"}'],
        description:
          'Form field: Series selector argument that selects the series from which to read the label names.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'Form field: The maximum number of label names to return.',
      }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for labels query.' },
)

export const LabelValuesOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Array(t.String(), { example: ['__name__', 'job', 'instance'] }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body with an array of strings.' },
)

export const SearchMetricNamesPostInputBodySchema = t.Object(
  {
    'match[]': t.Optional(
      t.Array(t.String(), {
        example: ['{job="prometheus"}'],
        description: 'Form field: Series selector argument used to scope metric discovery.',
      }),
    ),
    'search[]': t.Optional(
      t.Array(t.String(), {
        example: ['http_req'],
        description:
          'Form field: One or more search terms matched against metric names (OR logic).',
      }),
    ),
    search_expr: t.Optional(
      t.String({
        example: 'http AND NOT bucket',
        description:
          'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
      }),
    ),
    fuzz_threshold: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 80,
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
      }),
    ),
    fuzz_alg: t.Optional(
      t.UnionEnum(['subsequence', 'jarowinkler'], {
        example: 'subsequence',
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        default: undefined,
      }),
    ),
    case_sensitive: t.Optional(
      t.Boolean({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['alpha', 'score'], {
        example: 'alpha',
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        default: undefined,
      }),
    ),
    sort_dir: t.Optional(
      t.UnionEnum(['asc', 'dsc'], {
        example: 'asc',
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        default: undefined,
      }),
    ),
    include_score: t.Optional(
      t.Boolean({ description: 'Form field: Include the relevance score in each result record.' }),
    ),
    start: t.Optional(
      t.String({
        example: '2026-01-02T12:37:00.000Z',
        description: 'Form field: The start time of the query.',
      }),
    ),
    end: t.Optional(
      t.String({
        example: '2026-01-02T13:37:00.000Z',
        description: 'Form field: The end time of the query.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 20,
        description: 'Form field: The maximum number of results to return.',
        default: 100,
      }),
    ),
    batch_size: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 20,
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
    include_metadata: t.Optional(
      t.Boolean({ description: 'Form field: Include metric metadata in each result.' }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for metric name search.' },
)

export const SearchLabelNamesPostInputBodySchema = t.Object(
  {
    'match[]': t.Optional(
      t.Array(t.String(), {
        example: ['{__name__="up"}'],
        description: 'Form field: Series selector argument used to scope label discovery.',
      }),
    ),
    'search[]': t.Optional(
      t.Array(t.String(), {
        example: ['inst'],
        description: 'Form field: One or more search terms matched against label names (OR logic).',
      }),
    ),
    search_expr: t.Optional(
      t.String({
        example: 'inst OR job',
        description:
          'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
      }),
    ),
    fuzz_threshold: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 80,
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
      }),
    ),
    fuzz_alg: t.Optional(
      t.UnionEnum(['subsequence', 'jarowinkler'], {
        example: 'subsequence',
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        default: undefined,
      }),
    ),
    case_sensitive: t.Optional(
      t.Boolean({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['alpha', 'score'], {
        example: 'alpha',
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        default: undefined,
      }),
    ),
    sort_dir: t.Optional(
      t.UnionEnum(['asc', 'dsc'], {
        example: 'asc',
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        default: undefined,
      }),
    ),
    include_score: t.Optional(
      t.Boolean({ description: 'Form field: Include the relevance score in each result record.' }),
    ),
    start: t.Optional(
      t.String({
        example: '2026-01-02T12:37:00.000Z',
        description: 'Form field: The start time of the query.',
      }),
    ),
    end: t.Optional(
      t.String({
        example: '2026-01-02T13:37:00.000Z',
        description: 'Form field: The end time of the query.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 20,
        description: 'Form field: The maximum number of results to return.',
        default: 100,
      }),
    ),
    batch_size: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 20,
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for label name search.' },
)

export const SearchLabelValuesPostInputBodySchema = t.Object(
  {
    label: t.Optional(
      t.String({
        example: 'instance',
        description:
          'Form field: Label name whose values should be searched. Required unless cursor is set.',
      }),
    ),
    'match[]': t.Optional(
      t.Array(t.String(), {
        example: ['up'],
        description: 'Form field: Series selector argument used to scope label value discovery.',
      }),
    ),
    'search[]': t.Optional(
      t.Array(t.String(), {
        example: ['909'],
        description:
          'Form field: One or more search terms matched against label values (OR logic).',
      }),
    ),
    search_expr: t.Optional(
      t.String({
        example: '909 AND NOT 9091',
        description:
          'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
      }),
    ),
    fuzz_threshold: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 80,
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
      }),
    ),
    fuzz_alg: t.Optional(
      t.UnionEnum(['subsequence', 'jarowinkler'], {
        example: 'subsequence',
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        default: undefined,
      }),
    ),
    case_sensitive: t.Optional(
      t.Boolean({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['alpha', 'score'], {
        example: 'alpha',
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        default: undefined,
      }),
    ),
    sort_dir: t.Optional(
      t.UnionEnum(['asc', 'dsc'], {
        example: 'asc',
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        default: undefined,
      }),
    ),
    include_score: t.Optional(
      t.Boolean({ description: 'Form field: Include the relevance score in each result record.' }),
    ),
    start: t.Optional(
      t.String({
        example: '2026-01-02T12:37:00.000Z',
        description: 'Form field: The start time of the query.',
      }),
    ),
    end: t.Optional(
      t.String({
        example: '2026-01-02T13:37:00.000Z',
        description: 'Form field: The end time of the query.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 20,
        description: 'Form field: The maximum number of results to return.',
        default: 100,
      }),
    ),
    batch_size: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 20,
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for label value search.' },
)

export const SeriesOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Array(LabelsSchema, {
      example: [{ __name__: 'up', instance: 'localhost:9090', job: 'prometheus' }],
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body with an array of label sets.' },
)

export const SeriesPostInputBodySchema = t.Object(
  {
    start: t.Optional(
      t.String({
        example: '2023-07-21T20:00:00.000Z',
        description: 'Form field: The start time of the query.',
      }),
    ),
    end: t.Optional(
      t.String({
        example: '2023-07-21T21:00:00.000Z',
        description: 'Form field: The end time of the query.',
      }),
    ),
    'match[]': t.Array(t.String(), {
      example: ['{job="prometheus"}'],
      description: 'Form field: Series selector argument that selects the series to return.',
    }),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'Form field: The maximum number of series to return.',
      }),
    ),
  },
  { additionalProperties: false, description: 'POST request body for series query.' },
)

export const MetadataSchema = t.Object(
  {
    type: t.String({
      description: 'Metric type (counter, gauge, histogram, summary, or untyped).',
    }),
    unit: t.String({ description: 'Unit of the metric.' }),
    help: t.String({ description: 'Help text describing the metric.' }),
  },
  { additionalProperties: false, description: 'Metric metadata.' },
)

export const MetadataOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Record(t.String(), t.Array(MetadataSchema)),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for metadata endpoint.' },
)

export const MetricMetadataSchema = t.Object(
  {
    target: LabelsSchema,
    metric: t.Optional(t.String({ description: 'Metric name.' })),
    type: t.String({
      description: 'Metric type (counter, gauge, histogram, summary, or untyped).',
    }),
    help: t.String({ description: 'Help text describing the metric.' }),
    unit: t.String({ description: 'Unit of the metric.' }),
  },
  { additionalProperties: false, description: 'Target metric metadata.' },
)

export const TargetSchema = t.Object(
  {
    discoveredLabels: LabelsSchema,
    labels: LabelsSchema,
    scrapePool: t.String({ description: 'Name of the scrape pool.' }),
    scrapeUrl: t.String({ description: 'URL of the target.' }),
    globalUrl: t.String({ description: 'Global URL of the target.' }),
    lastError: t.String({ description: 'Last error message from scraping.' }),
    lastScrape: t.Date({ description: 'Timestamp of the last scrape.' }),
    lastScrapeDuration: t.Number({
      format: 'double',
      description: 'Duration of the last scrape in seconds.',
    }),
    health: t.String({ description: 'Health status of the target (up, down, or unknown).' }),
    scrapeInterval: t.String({ description: 'Scrape interval for this target.' }),
    scrapeTimeout: t.String({ description: 'Scrape timeout for this target.' }),
  },
  { additionalProperties: false, description: 'Scrape target information.' },
)

export const DroppedTargetSchema = t.Object(
  {
    discoveredLabels: LabelsSchema,
    scrapePool: t.String({ description: 'Name of the scrape pool.' }),
  },
  { additionalProperties: false, description: 'Dropped target information.' },
)

export const TargetDiscoverySchema = t.Object(
  {
    activeTargets: t.Array(TargetSchema),
    droppedTargets: t.Array(DroppedTargetSchema),
    droppedTargetCounts: t.Record(
      t.String(),
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Target discovery information including active and dropped targets.',
  },
)

export const TargetsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: TargetDiscoverySchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for targets endpoint.' },
)

export const TargetMetadataOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Array(MetricMetadataSchema, {
      example: [
        {
          help: 'The current health status of the target',
          metric: 'up',
          target: { instance: 'localhost:9090', job: 'prometheus' },
          type: 'gauge',
          unit: '',
        },
      ],
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body with an array of metric metadata.' },
)

export const ScrapePoolsDiscoverySchema = t.Object(
  { scrapePools: t.Array(t.String()) },
  { additionalProperties: false, description: 'List of all configured scrape pools.' },
)

export const ScrapePoolsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: ScrapePoolsDiscoverySchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for scrape pools endpoint.' },
)

export const ScrapePoolConfigDataSchema = t.Object(
  { yaml: t.String({ description: 'Effective scrape pool configuration in YAML format.' }) },
  { additionalProperties: false, description: 'Effective configuration for a scrape pool.' },
)

export const ScrapePoolConfigOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: ScrapePoolConfigDataSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for scrape pool config endpoint.' },
)

export const ConfigSchema = t.Object(
  {
    source_labels: t.Optional(
      t.Array(t.String(), { description: 'Source labels for relabeling.' }),
    ),
    separator: t.Optional(t.String({ description: 'Separator for source label values.' })),
    regex: t.Optional(t.String({ description: 'Regular expression for matching.' })),
    modulus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Modulus for hash-based relabeling.',
      }),
    ),
    target_label: t.Optional(t.String({ description: 'Target label name.' })),
    replacement: t.Optional(t.String({ description: 'Replacement value.' })),
    action: t.Optional(t.String({ description: 'Relabel action.' })),
  },
  { additionalProperties: false, description: 'Relabel configuration.' },
)

export const RelabelStepSchema = t.Object(
  { rule: ConfigSchema, output: LabelsSchema, keep: t.Boolean() },
  {
    additionalProperties: false,
    description: 'Relabel step showing the rule, output, and whether the target was kept.',
  },
)

export const RelabelStepsResponseSchema = t.Object(
  { steps: t.Array(RelabelStepSchema) },
  { additionalProperties: false, description: 'Relabeling steps response.' },
)

export const TargetRelabelStepsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: RelabelStepsResponseSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for target relabel steps endpoint.' },
)

export const RuleGroupSchema = t.Object(
  {
    name: t.String({ description: 'Name of the rule group.' }),
    file: t.String({ description: 'File containing the rule group.' }),
    rules: t.Array(t.Object({}, { description: 'Rule definition.' }), {
      description: 'Rules in this group.',
    }),
    interval: t.Number({ format: 'double', description: 'Evaluation interval in seconds.' }),
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum number of alerts for this group.',
    }),
    evaluationTime: t.Number({
      format: 'double',
      description: 'Time taken to evaluate the group in seconds.',
    }),
    lastEvaluation: t.Date({ description: 'Timestamp of the last evaluation.' }),
  },
  { additionalProperties: false, description: 'Rule group information.' },
)

export const RuleDiscoverySchema = t.Object(
  {
    groups: t.Array(RuleGroupSchema),
    groupNextToken: t.Optional(
      t.String({ description: 'Pagination token for the next page of groups.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Rule discovery information containing all rule groups.',
  },
)

export const RulesOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: RuleDiscoverySchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for rules endpoint.' },
)

export const AlertSchema = t.Object(
  {
    labels: LabelsSchema,
    annotations: LabelsSchema,
    state: t.String({ description: 'State of the alert (pending, firing, or inactive).' }),
    value: t.String({ description: 'Value of the alert expression.' }),
    activeAt: t.Optional(t.Date({ description: 'Timestamp when the alert became active.' })),
    keepFiringSince: t.Optional(
      t.Date({ description: 'Timestamp since the alert has been kept firing.' }),
    ),
  },
  { additionalProperties: false, description: 'Alert information.' },
)

export const AlertDiscoverySchema = t.Object(
  { alerts: t.Array(AlertSchema) },
  {
    additionalProperties: false,
    description: 'Alert discovery information containing all active alerts.',
  },
)

export const AlertsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: AlertDiscoverySchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for alerts endpoint.' },
)

export const AlertmanagerTargetSchema = t.Object(
  { url: t.String({ description: 'URL of the Alertmanager instance.' }) },
  { additionalProperties: false, description: 'Alertmanager target information.' },
)

export const AlertmanagerDiscoverySchema = t.Object(
  {
    activeAlertmanagers: t.Array(AlertmanagerTargetSchema),
    droppedAlertmanagers: t.Array(AlertmanagerTargetSchema),
  },
  {
    additionalProperties: false,
    description: 'Alertmanager discovery information including active and dropped instances.',
  },
)

export const AlertmanagersOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: AlertmanagerDiscoverySchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for alertmanagers endpoint.' },
)

export const StatusConfigDataSchema = t.Object(
  { yaml: t.String({ description: 'Prometheus configuration in YAML format.' }) },
  { additionalProperties: false, description: 'Prometheus configuration.' },
)

export const StatusConfigOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: StatusConfigDataSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for status config endpoint.' },
)

export const RuntimeInfoSchema = t.Object(
  {
    startTime: t.Date(),
    CWD: t.String(),
    hostname: t.String(),
    serverTime: t.Date(),
    reloadConfigSuccess: t.Boolean(),
    lastConfigTime: t.Date(),
    corruptionCount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    goroutineCount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    GOMAXPROCS: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    GOMEMLIMIT: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    GOGC: t.String(),
    GODEBUG: t.String(),
    storageRetention: t.String(),
  },
  { additionalProperties: false, description: 'Prometheus runtime information.' },
)

export const StatusRuntimeInfoOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: RuntimeInfoSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for status runtime info endpoint.' },
)

export const PrometheusVersionSchema = t.Object(
  {
    version: t.String(),
    revision: t.String(),
    branch: t.String(),
    buildUser: t.String(),
    buildDate: t.String(),
    goVersion: t.String(),
  },
  { additionalProperties: false, description: 'Prometheus version information.' },
)

export const StatusBuildInfoOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: PrometheusVersionSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for status build info endpoint.' },
)

export const StatusFlagsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Record(t.String(), t.String()),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for status flags endpoint.' },
)

export const HeadStatsSchema = t.Object(
  {
    numSeries: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    numLabelPairs: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    chunkCount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    minTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    maxTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false, description: 'TSDB head statistics.' },
)

export const TSDBStatSchema = t.Object(
  { name: t.String(), value: t.Integer({ format: 'int64', maximum: 9007199254740991 }) },
  { additionalProperties: false, description: 'TSDB statistic.' },
)

export const TSDBStatusSchema = t.Object(
  {
    headStats: HeadStatsSchema,
    seriesCountByMetricName: t.Array(TSDBStatSchema),
    labelValueCountByLabelName: t.Array(TSDBStatSchema),
    memoryInBytesByLabelName: t.Array(TSDBStatSchema),
    seriesCountByLabelValuePair: t.Array(TSDBStatSchema),
  },
  { additionalProperties: false, description: 'TSDB status information.' },
)

export const StatusTSDBOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: TSDBStatusSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for status TSDB endpoint.' },
)

export const BlockDescSchema = t.Object(
  {
    ulid: t.String(),
    minTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    maxTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false, description: 'Block descriptor.' },
)

export const BlockStatsSchema = t.Object(
  {
    numSamples: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    numSeries: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    numChunks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    numTombstones: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    numFloatSamples: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    numHistogramSamples: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false, description: 'Block statistics.' },
)

export const BlockMetaCompactionSchema = t.Object(
  {
    level: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    sources: t.Optional(t.Array(t.String())),
    parents: t.Optional(t.Array(BlockDescSchema)),
    failed: t.Optional(t.Boolean()),
    deletable: t.Optional(t.Boolean()),
    hints: t.Optional(t.Array(t.String())),
  },
  { additionalProperties: false, description: 'Block compaction metadata.' },
)

export const BlockMetaSchema = t.Object(
  {
    ulid: t.String(),
    minTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    maxTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stats: t.Optional(BlockStatsSchema),
    compaction: BlockMetaCompactionSchema,
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false, description: 'Block metadata.' },
)

export const StatusTSDBBlocksDataSchema = t.Object(
  { blocks: t.Array(BlockMetaSchema) },
  { additionalProperties: false, description: 'TSDB blocks information.' },
)

export const StatusTSDBBlocksOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: StatusTSDBBlocksDataSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for status TSDB blocks endpoint.' },
)

export const StatusWALReplayDataSchema = t.Object(
  {
    min: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    max: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    current: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false, description: 'WAL replay status.' },
)

export const StatusWALReplayOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: StatusWALReplayDataSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for status WAL replay endpoint.' },
)

export const StatusSelfMetricsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Unknown(),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Generic response body.' },
)

export const DeleteSeriesOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body containing only status.' },
)

export const CleanTombstonesOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body containing only status.' },
)

export const DataStructSchema = t.Object(
  { name: t.String() },
  { additionalProperties: false, description: 'Generic data structure with a name field.' },
)

export const SnapshotOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: DataStructSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body for snapshot endpoint.' },
)

export const NotificationSchema = t.Object(
  { text: t.String(), date: t.Date(), active: t.Boolean() },
  { additionalProperties: false, description: 'Server notification.' },
)

export const NotificationsOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Array(NotificationSchema, {
      example: [{ active: true, date: '2023-07-21T20:00:00.000Z', text: 'Server is running' }],
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Response body with an array of notifications.' },
)

export const FeaturesOutputBodySchema = t.Object(
  {
    status: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Response status.',
      default: undefined,
    }),
    data: t.Unknown(),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: t.Optional(
      t.Array(t.String(), {
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Generic response body.' },
)
