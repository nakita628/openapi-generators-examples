import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    errorType: Schema.String.annotate({
      description: 'Type of error that occurred.',
      jsonSchemaExamples: ['bad_data'],
    }),
    error: Schema.String.annotate({
      description: 'Human-readable error message.',
      jsonSchemaExamples: ['invalid parameter'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'errorType', 'error'].includes(key)),
    ),
  )
  .annotate({ description: 'Error response.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const LabelsSchema = Schema.Unknown.annotate({
  description: 'Label set represented as a key-value map.',
})

export type Labels = Schema.Schema.Type<typeof LabelsSchema>

export const FloatSampleSchema = Schema.StructWithRest(
  Schema.Struct({
    metric: LabelsSchema,
    value: Schema.Array(Schema.Union([Schema.Number, Schema.String]))
      .check(Schema.isBetweenLength(2, 2))
      .annotate({
        description: 'Timestamp and float value as [unixTimestamp, stringValue].',
        jsonSchemaExamples: [[1767436620, '1']],
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metric', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'A sample with a float value.' })

export type FloatSample = Schema.Schema.Type<typeof FloatSampleSchema>

export const HistogramValueSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.String.annotate({ description: 'Total count of observations.' }),
    sum: Schema.String.annotate({ description: 'Sum of all observed values.' }),
    buckets: Schema.optionalKey(
      Schema.Array(Schema.Array(Schema.Union([Schema.Number, Schema.String]))).annotate({
        description: 'Histogram buckets as [boundary_rule, lower, upper, count].',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'sum', 'buckets'].includes(key)),
    ),
  )
  .annotate({ description: 'Native histogram value representation.' })

export type HistogramValue = Schema.Schema.Type<typeof HistogramValueSchema>

export const HistogramSampleSchema = Schema.StructWithRest(
  Schema.Struct({
    metric: LabelsSchema,
    histogram: Schema.Array(Schema.Union([Schema.Number, HistogramValueSchema]))
      .check(Schema.isBetweenLength(2, 2))
      .annotate({
        description: 'Timestamp and histogram value as [unixTimestamp, histogramObject].',
        jsonSchemaExamples: [[1767436620, { buckets: [], count: '60', sum: '120' }]],
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metric', 'histogram'].includes(key)),
    ),
  )
  .annotate({ description: 'A sample with a native histogram value.' })

export type HistogramSample = Schema.Schema.Type<typeof HistogramSampleSchema>

export const QueryStatsSchema = Schema.Struct({
  timings: Schema.optionalKey(
    Schema.Struct({
      evalTotalTime: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Total evaluation time in seconds.' }),
      ),
      resultSortTime: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Time spent sorting results in seconds.' }),
      ),
      queryPreparationTime: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Query preparation time in seconds.' }),
      ),
      innerEvalTime: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Inner evaluation time in seconds.' }),
      ),
      execQueueTime: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Execution queue wait time in seconds.' }),
      ),
      execTotalTime: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Total execution time in seconds.' }),
      ),
    }),
  ),
  samples: Schema.optionalKey(
    Schema.Struct({
      totalQueryableSamples: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Logical underlying sample consumption, including subqueries but excluding their materialized results. Overlapping windows can count the same sample repeatedly.',
        }),
      ),
      peakSamples: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Peak number of samples in memory.',
        }),
      ),
      totalQueryableSamplesPerStep: Schema.optionalKey(
        Schema.Array(
          Schema.Array(Schema.Number)
            .check(Schema.isBetweenLength(2, 2))
            .annotate({ description: 'Timestamp and sample count as [timestamp, count].' }),
        ).annotate({
          description:
            'Logical underlying sample consumption per step (only included with stats=all).',
        }),
      ),
      seriesTouched: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'Number of series consumed during execution, summed across selectors. Repeated selectors can count the same series more than once.',
          }),
      ),
      samplesRead: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Evaluator input samples, counting only new points across overlapping range-vector windows. With query-cost enabled, includes all evaluated subquery steps; otherwise only consumed windows. Not physical storage I/O.',
        }),
      ),
      samplesReadPerStep: Schema.optionalKey(
        Schema.Array(
          Schema.Array(Schema.Number)
            .check(Schema.isBetweenLength(2, 2))
            .annotate({ description: 'Timestamp and sample count as [timestamp, count].' }),
        ).annotate({
          description:
            'Samples read per step (only included with stats=all when per-step stats enabled).',
        }),
      ),
    }),
  ),
}).annotate({
  description: 'Query execution statistics (included when the stats query parameter is provided).',
})

export type QueryStats = Schema.Schema.Type<typeof QueryStatsSchema>

export const CostEstimateSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesTouched: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Estimated series reads, summed across explicit selectors. Shared series may be counted repeatedly; implicit info() reads are omitted with a warning.',
      }),
    samplesRead: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Storage input in sample units: one per float, weighted by in-memory size for native histograms.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesTouched', 'samplesRead'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Estimated storage input. Values may overestimate or underestimate actual cost; warnings identify incomplete estimates.',
  })

export type CostEstimate = Schema.Schema.Type<typeof CostEstimateSchema>

export const ActualCostSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesTouched: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Number of series the query loaded, summed per selector. Series shared between selectors may be counted more than once, so this is an upper bound.',
      }),
    samplesRead: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Samples read by the evaluator in the engine's sample units; the same quantity as the samplesRead query statistic.",
      }),
    peakSamples: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Highest number of samples held in memory at once. Omitted when zero.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seriesTouched', 'samplesRead', 'peakSamples'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Actual resource cost measured while the query executed.' })

export type ActualCost = Schema.Schema.Type<typeof ActualCostSchema>

export const QueryCostComparisonSchema = Schema.StructWithRest(
  Schema.Struct({ estimated: CostEstimateSchema, actual: ActualCostSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['estimated', 'actual'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Estimated storage input paired with the actual cost measured during execution. The estimated cost has no peakSamples; the actual cost includes it. Requires the query-cost feature flag (--enable-feature=query-cost).',
  })

export type QueryCostComparison = Schema.Schema.Type<typeof QueryCostComparisonSchema>

export const FloatSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    metric: LabelsSchema,
    values: Schema.Array(
      Schema.Array(Schema.Union([Schema.Number, Schema.String])).check(
        Schema.isBetweenLength(2, 2),
      ),
    ).annotate({ description: 'Array of [timestamp, stringValue] pairs for float values.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metric', 'values'].includes(key)),
    ),
  )
  .annotate({ description: 'A time series with float values.' })

export type FloatSeries = Schema.Schema.Type<typeof FloatSeriesSchema>

export const HistogramSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    metric: LabelsSchema,
    histograms: Schema.Array(
      Schema.Array(Schema.Union([Schema.Number, HistogramValueSchema])).check(
        Schema.isBetweenLength(2, 2),
      ),
    ).annotate({
      description: 'Array of [timestamp, histogramObject] pairs for histogram values.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metric', 'histograms'].includes(key)),
    ),
  )
  .annotate({ description: 'A time series with native histogram values.' })

export type HistogramSeries = Schema.Schema.Type<typeof HistogramSeriesSchema>

export const QueryDataSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      resultType: Schema.Literal('vector'),
      result: Schema.Array(Schema.Union([FloatSampleSchema, HistogramSampleSchema])).annotate({
        description: 'Array of samples (either float or histogram).',
      }),
      stats: Schema.optionalKey(QueryStatsSchema),
      cost: Schema.optionalKey(QueryCostComparisonSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['resultType', 'result', 'stats', 'cost'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      resultType: Schema.Literal('matrix'),
      result: Schema.Array(Schema.Union([FloatSeriesSchema, HistogramSeriesSchema])).annotate({
        description: 'Array of time series (either float or histogram).',
      }),
      stats: Schema.optionalKey(QueryStatsSchema),
      cost: Schema.optionalKey(QueryCostComparisonSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['resultType', 'result', 'stats', 'cost'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      resultType: Schema.Literal('scalar'),
      result: Schema.Array(Schema.Union([Schema.Number, Schema.String]))
        .check(Schema.isBetweenLength(2, 2))
        .annotate({ description: 'Scalar value as [timestamp, stringValue].' }),
      stats: Schema.optionalKey(QueryStatsSchema),
      cost: Schema.optionalKey(QueryCostComparisonSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['resultType', 'result', 'stats', 'cost'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      resultType: Schema.Literal('string'),
      result: Schema.Array(Schema.String)
        .check(Schema.isBetweenLength(2, 2))
        .annotate({ description: 'String value as [timestamp, stringValue].' }),
      stats: Schema.optionalKey(QueryStatsSchema),
      cost: Schema.optionalKey(QueryCostComparisonSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['resultType', 'result', 'stats', 'cost'].includes(key)),
    ),
  ),
]).annotate({
  description: "Query result data. The structure of 'result' depends on 'resultType'.",
  jsonSchemaExamples: [
    {
      result: [{ metric: { __name__: 'up', job: 'prometheus' }, value: [1627845600, '1'] }],
      resultType: 'vector',
    },
  ],
})

export type QueryData = Schema.Schema.Type<typeof QueryDataSchema>

export const QueryOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: QueryDataSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for instant query.' })

export type QueryOutputBody = Schema.Schema.Type<typeof QueryOutputBodySchema>

export const QueryRangeOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: QueryDataSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for range query.' })

export type QueryRangeOutputBody = Schema.Schema.Type<typeof QueryRangeOutputBodySchema>

export const QueryPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Form field: The PromQL query to execute.',
      jsonSchemaExamples: ['up'],
    }),
    time: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
        jsonSchemaExamples: ['2023-07-21T20:10:51.781Z'],
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Form field: The maximum number of metrics to return.',
          jsonSchemaExamples: [100],
        }),
    ),
    timeout: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
    lookback_delta: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: Override the lookback period for this query (optional).',
        jsonSchemaExamples: ['5m'],
      }),
    ),
    stats: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
        jsonSchemaExamples: ['all'],
      }),
    ),
    cost: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      }),
    ),
    max_series: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [1000],
        }),
    ),
    max_samples_read: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [100000],
        }),
    ),
    max_query_duration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'query',
          'time',
          'limit',
          'timeout',
          'lookback_delta',
          'stats',
          'cost',
          'max_series',
          'max_samples_read',
          'max_query_duration',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'POST request body for instant query.' })

export type QueryPostInputBody = Schema.Schema.Type<typeof QueryPostInputBodySchema>

export const QueryRangePostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Form field: The query to execute.',
      jsonSchemaExamples: ['rate(http_requests_total[5m])'],
    }),
    start: Schema.String.annotate({
      description: 'Form field: The start time of the query.',
      jsonSchemaExamples: ['2023-07-21T20:10:30.781Z'],
    }),
    end: Schema.String.annotate({
      description: 'Form field: The end time of the query.',
      jsonSchemaExamples: ['2023-07-21T20:20:30.781Z'],
    }),
    step: Schema.String.annotate({
      description: 'Form field: The step size of the query.',
      jsonSchemaExamples: ['15s'],
    }),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Form field: The maximum number of metrics to return.',
          jsonSchemaExamples: [100],
        }),
    ),
    timeout: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
    lookback_delta: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: Override the lookback period for this query (optional).',
        jsonSchemaExamples: ['5m'],
      }),
    ),
    stats: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
        jsonSchemaExamples: ['all'],
      }),
    ),
    cost: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      }),
    ),
    max_series: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [1000],
        }),
    ),
    max_samples_read: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [100000],
        }),
    ),
    max_query_duration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'query',
          'start',
          'end',
          'step',
          'limit',
          'timeout',
          'lookback_delta',
          'stats',
          'cost',
          'max_series',
          'max_samples_read',
          'max_query_duration',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'POST request body for range query.' })

export type QueryRangePostInputBody = Schema.Schema.Type<typeof QueryRangePostInputBodySchema>

export const QueryExemplarsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Unknown.annotate({
      description: 'Response data (structure varies by endpoint).',
      jsonSchemaExamples: [{ result: 'ok' }],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Generic response body.' })

export type QueryExemplarsOutputBody = Schema.Schema.Type<typeof QueryExemplarsOutputBodySchema>

export const QueryExemplarsPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Form field: The query to execute.',
      jsonSchemaExamples: ['http_requests_total'],
    }),
    start: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The start time of the query.',
        jsonSchemaExamples: ['2023-07-21T20:00:00.000Z'],
      }),
    ),
    end: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The end time of the query.',
        jsonSchemaExamples: ['2023-07-21T21:00:00.000Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'start', 'end'].includes(key)),
    ),
  )
  .annotate({ description: 'POST request body for exemplars query.' })

export type QueryExemplarsPostInputBody = Schema.Schema.Type<
  typeof QueryExemplarsPostInputBodySchema
>

export const FormatQueryOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.String.annotate({
      description: 'Formatted query string.',
      jsonSchemaExamples: ['sum by(status) (rate(http_requests_total[5m]))'],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for format query endpoint.' })

export type FormatQueryOutputBody = Schema.Schema.Type<typeof FormatQueryOutputBodySchema>

export const FormatQueryPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Form field: The query to format.',
      jsonSchemaExamples: ['sum(rate(http_requests_total[5m])) by (status)'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['query'].includes(key))))
  .annotate({ description: 'POST request body for format query.' })

export type FormatQueryPostInputBody = Schema.Schema.Type<typeof FormatQueryPostInputBodySchema>

export const ParseQueryOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Unknown.annotate({
      description: 'Response data (structure varies by endpoint).',
      jsonSchemaExamples: [{ result: 'ok' }],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Generic response body.' })

export type ParseQueryOutputBody = Schema.Schema.Type<typeof ParseQueryOutputBodySchema>

export const ParseQueryPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Form field: The query to parse.',
      jsonSchemaExamples: ['sum(rate(http_requests_total[5m]))'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['query'].includes(key))))
  .annotate({ description: 'POST request body for parse query.' })

export type ParseQueryPostInputBody = Schema.Schema.Type<typeof ParseQueryPostInputBodySchema>

export const QueryCostDataSchema = Schema.StructWithRest(
  Schema.Struct({ estimate: CostEstimateSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['estimate'].includes(key))),
  )
  .annotate({ description: 'Estimated cost of a query computed without executing it.' })

export type QueryCostData = Schema.Schema.Type<typeof QueryCostDataSchema>

export const QueryCostOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: QueryCostDataSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for query cost estimation.' })

export type QueryCostOutputBody = Schema.Schema.Type<typeof QueryCostOutputBodySchema>

export const QueryCostPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Form field: The PromQL query to estimate.',
      jsonSchemaExamples: ['up'],
    }),
    time: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
        jsonSchemaExamples: ['2023-07-21T20:10:51.781Z'],
      }),
    ),
    timeout: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
    lookback_delta: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: Override the lookback period for this query (optional).',
        jsonSchemaExamples: ['5m'],
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
          jsonSchemaExamples: [100],
        }),
    ),
    stats: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
        jsonSchemaExamples: ['all'],
      }),
    ),
    cost: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      }),
    ),
    max_series: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [1000],
        }),
    ),
    max_samples_read: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [100000],
        }),
    ),
    max_query_duration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'query',
          'time',
          'timeout',
          'lookback_delta',
          'limit',
          'stats',
          'cost',
          'max_series',
          'max_samples_read',
          'max_query_duration',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'POST request body for instant query cost estimation.' })

export type QueryCostPostInputBody = Schema.Schema.Type<typeof QueryCostPostInputBodySchema>

export const QueryRangeCostPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Form field: The PromQL query to estimate.',
      jsonSchemaExamples: ['rate(http_requests_total[5m])'],
    }),
    start: Schema.String.annotate({
      description: 'Form field: The start time of the query.',
      jsonSchemaExamples: ['2023-07-21T20:10:30.781Z'],
    }),
    end: Schema.String.annotate({
      description: 'Form field: The end time of the query.',
      jsonSchemaExamples: ['2023-07-21T20:20:30.781Z'],
    }),
    step: Schema.String.annotate({
      description: 'Form field: The step size of the query.',
      jsonSchemaExamples: ['15s'],
    }),
    timeout: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
    lookback_delta: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: Override the lookback period for this query (optional).',
        jsonSchemaExamples: ['5m'],
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
          jsonSchemaExamples: [100],
        }),
    ),
    stats: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
        jsonSchemaExamples: ['all'],
      }),
    ),
    cost: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      }),
    ),
    max_series: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [1000],
        }),
    ),
    max_samples_read: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          jsonSchemaExamples: [100000],
        }),
    ),
    max_query_duration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        jsonSchemaExamples: ['30s'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'query',
          'start',
          'end',
          'step',
          'timeout',
          'lookback_delta',
          'limit',
          'stats',
          'cost',
          'max_series',
          'max_samples_read',
          'max_query_duration',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'POST request body for range query cost estimation.' })

export type QueryRangeCostPostInputBody = Schema.Schema.Type<
  typeof QueryRangeCostPostInputBodySchema
>

export const LabelsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['__name__', 'job', 'instance']],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body with an array of strings.' })

export type LabelsOutputBody = Schema.Schema.Type<typeof LabelsOutputBodySchema>

export const LabelsPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    start: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The start time of the query.',
        jsonSchemaExamples: ['2023-07-21T20:00:00.000Z'],
      }),
    ),
    end: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The end time of the query.',
        jsonSchemaExamples: ['2023-07-21T21:00:00.000Z'],
      }),
    ),
    'match[]': Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Form field: Series selector argument that selects the series from which to read the label names.',
        jsonSchemaExamples: [['{job="prometheus"}']],
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Form field: The maximum number of label names to return.',
          jsonSchemaExamples: [100],
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['start', 'end', 'match[]', 'limit'].includes(key)),
    ),
  )
  .annotate({ description: 'POST request body for labels query.' })

export type LabelsPostInputBody = Schema.Schema.Type<typeof LabelsPostInputBodySchema>

export const LabelValuesOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['__name__', 'job', 'instance']],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body with an array of strings.' })

export type LabelValuesOutputBody = Schema.Schema.Type<typeof LabelValuesOutputBodySchema>

export const SearchMetricNamesPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    'match[]': Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Form field: Series selector argument used to scope metric discovery.',
        jsonSchemaExamples: [['{job="prometheus"}']],
      }),
    ),
    'search[]': Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Form field: One or more search terms matched against metric names (OR logic).',
        jsonSchemaExamples: [['http_req']],
      }),
    ),
    search_expr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        jsonSchemaExamples: ['http AND NOT bucket'],
      }),
    ),
    fuzz_threshold: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          jsonSchemaExamples: [80],
        }),
    ),
    fuzz_alg: Schema.optionalKey(
      Schema.Literals(['subsequence', 'jarowinkler']).annotate({
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        jsonSchemaExamples: ['subsequence'],
      }),
    ),
    case_sensitive: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: Schema.optionalKey(
      Schema.Literals(['alpha', 'score']).annotate({
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        jsonSchemaExamples: ['alpha'],
      }),
    ),
    sort_dir: Schema.optionalKey(
      Schema.Literals(['asc', 'dsc']).annotate({
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        jsonSchemaExamples: ['asc'],
      }),
    ),
    include_score: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Form field: Include the relevance score in each result record.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The start time of the query.',
        jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
      }),
    ),
    end: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The end time of the query.',
        jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
      }),
    ),
    limit: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
      .annotate({
        description: 'Form field: The maximum number of results to return.',
        jsonSchemaExamples: [20],
      }),
    batch_size: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
      .annotate({
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        jsonSchemaExamples: [20],
      }),
    cursor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
    include_metadata: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Form field: Include metric metadata in each result.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'match[]',
          'search[]',
          'search_expr',
          'fuzz_threshold',
          'fuzz_alg',
          'case_sensitive',
          'sort_by',
          'sort_dir',
          'include_score',
          'start',
          'end',
          'limit',
          'batch_size',
          'cursor',
          'include_metadata',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'POST request body for metric name search.' })

export type SearchMetricNamesPostInputBody = Schema.Schema.Type<
  typeof SearchMetricNamesPostInputBodySchema
>

export const SearchLabelNamesPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    'match[]': Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Form field: Series selector argument used to scope label discovery.',
        jsonSchemaExamples: [['{__name__="up"}']],
      }),
    ),
    'search[]': Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Form field: One or more search terms matched against label names (OR logic).',
        jsonSchemaExamples: [['inst']],
      }),
    ),
    search_expr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        jsonSchemaExamples: ['inst OR job'],
      }),
    ),
    fuzz_threshold: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          jsonSchemaExamples: [80],
        }),
    ),
    fuzz_alg: Schema.optionalKey(
      Schema.Literals(['subsequence', 'jarowinkler']).annotate({
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        jsonSchemaExamples: ['subsequence'],
      }),
    ),
    case_sensitive: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: Schema.optionalKey(
      Schema.Literals(['alpha', 'score']).annotate({
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        jsonSchemaExamples: ['alpha'],
      }),
    ),
    sort_dir: Schema.optionalKey(
      Schema.Literals(['asc', 'dsc']).annotate({
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        jsonSchemaExamples: ['asc'],
      }),
    ),
    include_score: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Form field: Include the relevance score in each result record.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The start time of the query.',
        jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
      }),
    ),
    end: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The end time of the query.',
        jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
      }),
    ),
    limit: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
      .annotate({
        description: 'Form field: The maximum number of results to return.',
        jsonSchemaExamples: [20],
      }),
    batch_size: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
      .annotate({
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        jsonSchemaExamples: [20],
      }),
    cursor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'match[]',
          'search[]',
          'search_expr',
          'fuzz_threshold',
          'fuzz_alg',
          'case_sensitive',
          'sort_by',
          'sort_dir',
          'include_score',
          'start',
          'end',
          'limit',
          'batch_size',
          'cursor',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'POST request body for label name search.' })

export type SearchLabelNamesPostInputBody = Schema.Schema.Type<
  typeof SearchLabelNamesPostInputBodySchema
>

export const SearchLabelValuesPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    label: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Label name whose values should be searched. Required unless cursor is set.',
        jsonSchemaExamples: ['instance'],
      }),
    ),
    'match[]': Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Form field: Series selector argument used to scope label value discovery.',
        jsonSchemaExamples: [['up']],
      }),
    ),
    'search[]': Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Form field: One or more search terms matched against label values (OR logic).',
        jsonSchemaExamples: [['909']],
      }),
    ),
    search_expr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        jsonSchemaExamples: ['909 AND NOT 9091'],
      }),
    ),
    fuzz_threshold: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          jsonSchemaExamples: [80],
        }),
    ),
    fuzz_alg: Schema.optionalKey(
      Schema.Literals(['subsequence', 'jarowinkler']).annotate({
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        jsonSchemaExamples: ['subsequence'],
      }),
    ),
    case_sensitive: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
    ),
    sort_by: Schema.optionalKey(
      Schema.Literals(['alpha', 'score']).annotate({
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        jsonSchemaExamples: ['alpha'],
      }),
    ),
    sort_dir: Schema.optionalKey(
      Schema.Literals(['asc', 'dsc']).annotate({
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        jsonSchemaExamples: ['asc'],
      }),
    ),
    include_score: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Form field: Include the relevance score in each result record.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The start time of the query.',
        jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
      }),
    ),
    end: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The end time of the query.',
        jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
      }),
    ),
    limit: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
      .annotate({
        description: 'Form field: The maximum number of results to return.',
        jsonSchemaExamples: [20],
      }),
    batch_size: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
      .annotate({
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        jsonSchemaExamples: [20],
      }),
    cursor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'label',
          'match[]',
          'search[]',
          'search_expr',
          'fuzz_threshold',
          'fuzz_alg',
          'case_sensitive',
          'sort_by',
          'sort_dir',
          'include_score',
          'start',
          'end',
          'limit',
          'batch_size',
          'cursor',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'POST request body for label value search.' })

export type SearchLabelValuesPostInputBody = Schema.Schema.Type<
  typeof SearchLabelValuesPostInputBodySchema
>

export const SeriesOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Array(LabelsSchema).annotate({
      jsonSchemaExamples: [[{ __name__: 'up', instance: 'localhost:9090', job: 'prometheus' }]],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body with an array of label sets.' })

export type SeriesOutputBody = Schema.Schema.Type<typeof SeriesOutputBodySchema>

export const SeriesPostInputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    start: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The start time of the query.',
        jsonSchemaExamples: ['2023-07-21T20:00:00.000Z'],
      }),
    ),
    end: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Form field: The end time of the query.',
        jsonSchemaExamples: ['2023-07-21T21:00:00.000Z'],
      }),
    ),
    'match[]': Schema.Array(Schema.String).annotate({
      description: 'Form field: Series selector argument that selects the series to return.',
      jsonSchemaExamples: [['{job="prometheus"}']],
    }),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Form field: The maximum number of series to return.',
          jsonSchemaExamples: [100],
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['start', 'end', 'match[]', 'limit'].includes(key)),
    ),
  )
  .annotate({ description: 'POST request body for series query.' })

export type SeriesPostInputBody = Schema.Schema.Type<typeof SeriesPostInputBodySchema>

export const MetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.annotate({
      description: 'Metric type (counter, gauge, histogram, summary, or untyped).',
    }),
    unit: Schema.String.annotate({ description: 'Unit of the metric.' }),
    help: Schema.String.annotate({ description: 'Help text describing the metric.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'unit', 'help'].includes(key)),
    ),
  )
  .annotate({ description: 'Metric metadata.' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const MetadataOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Record(Schema.String, Schema.Array(MetadataSchema)),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for metadata endpoint.' })

export type MetadataOutputBody = Schema.Schema.Type<typeof MetadataOutputBodySchema>

export const MetricMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    target: LabelsSchema,
    metric: Schema.optionalKey(Schema.String.annotate({ description: 'Metric name.' })),
    type: Schema.String.annotate({
      description: 'Metric type (counter, gauge, histogram, summary, or untyped).',
    }),
    help: Schema.String.annotate({ description: 'Help text describing the metric.' }),
    unit: Schema.String.annotate({ description: 'Unit of the metric.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['target', 'metric', 'type', 'help', 'unit'].includes(key)),
    ),
  )
  .annotate({ description: 'Target metric metadata.' })

export type MetricMetadata = Schema.Schema.Type<typeof MetricMetadataSchema>

export const TargetSchema = Schema.StructWithRest(
  Schema.Struct({
    discoveredLabels: LabelsSchema,
    labels: LabelsSchema,
    scrapePool: Schema.String.annotate({ description: 'Name of the scrape pool.' }),
    scrapeUrl: Schema.String.annotate({ description: 'URL of the target.' }),
    globalUrl: Schema.String.annotate({ description: 'Global URL of the target.' }),
    lastError: Schema.String.annotate({ description: 'Last error message from scraping.' }),
    lastScrape: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the last scrape.' }),
    lastScrapeDuration: Schema.Number.annotate({
      description: 'Duration of the last scrape in seconds.',
    }),
    health: Schema.String.annotate({
      description: 'Health status of the target (up, down, or unknown).',
    }),
    scrapeInterval: Schema.String.annotate({ description: 'Scrape interval for this target.' }),
    scrapeTimeout: Schema.String.annotate({ description: 'Scrape timeout for this target.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'discoveredLabels',
          'labels',
          'scrapePool',
          'scrapeUrl',
          'globalUrl',
          'lastError',
          'lastScrape',
          'lastScrapeDuration',
          'health',
          'scrapeInterval',
          'scrapeTimeout',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Scrape target information.' })

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const DroppedTargetSchema = Schema.StructWithRest(
  Schema.Struct({
    discoveredLabels: LabelsSchema,
    scrapePool: Schema.String.annotate({ description: 'Name of the scrape pool.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['discoveredLabels', 'scrapePool'].includes(key)),
    ),
  )
  .annotate({ description: 'Dropped target information.' })

export type DroppedTarget = Schema.Schema.Type<typeof DroppedTargetSchema>

export const TargetDiscoverySchema = Schema.StructWithRest(
  Schema.Struct({
    activeTargets: Schema.Array(TargetSchema),
    droppedTargets: Schema.Array(DroppedTargetSchema),
    droppedTargetCounts: Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['activeTargets', 'droppedTargets', 'droppedTargetCounts'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Target discovery information including active and dropped targets.' })

export type TargetDiscovery = Schema.Schema.Type<typeof TargetDiscoverySchema>

export const TargetsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: TargetDiscoverySchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for targets endpoint.' })

export type TargetsOutputBody = Schema.Schema.Type<typeof TargetsOutputBodySchema>

export const TargetMetadataOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Array(MetricMetadataSchema).annotate({
      jsonSchemaExamples: [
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
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body with an array of metric metadata.' })

export type TargetMetadataOutputBody = Schema.Schema.Type<typeof TargetMetadataOutputBodySchema>

export const ScrapePoolsDiscoverySchema = Schema.StructWithRest(
  Schema.Struct({ scrapePools: Schema.Array(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['scrapePools'].includes(key))),
  )
  .annotate({ description: 'List of all configured scrape pools.' })

export type ScrapePoolsDiscovery = Schema.Schema.Type<typeof ScrapePoolsDiscoverySchema>

export const ScrapePoolsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: ScrapePoolsDiscoverySchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for scrape pools endpoint.' })

export type ScrapePoolsOutputBody = Schema.Schema.Type<typeof ScrapePoolsOutputBodySchema>

export const ScrapePoolConfigDataSchema = Schema.StructWithRest(
  Schema.Struct({
    yaml: Schema.String.annotate({
      description: 'Effective scrape pool configuration in YAML format.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['yaml'].includes(key))))
  .annotate({ description: 'Effective configuration for a scrape pool.' })

export type ScrapePoolConfigData = Schema.Schema.Type<typeof ScrapePoolConfigDataSchema>

export const ScrapePoolConfigOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: ScrapePoolConfigDataSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for scrape pool config endpoint.' })

export type ScrapePoolConfigOutputBody = Schema.Schema.Type<typeof ScrapePoolConfigOutputBodySchema>

export const ConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    source_labels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Source labels for relabeling.' }),
    ),
    separator: Schema.optionalKey(
      Schema.String.annotate({ description: 'Separator for source label values.' }),
    ),
    regex: Schema.optionalKey(
      Schema.String.annotate({ description: 'Regular expression for matching.' }),
    ),
    modulus: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Modulus for hash-based relabeling.' }),
    ),
    target_label: Schema.optionalKey(Schema.String.annotate({ description: 'Target label name.' })),
    replacement: Schema.optionalKey(Schema.String.annotate({ description: 'Replacement value.' })),
    action: Schema.optionalKey(Schema.String.annotate({ description: 'Relabel action.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'source_labels',
          'separator',
          'regex',
          'modulus',
          'target_label',
          'replacement',
          'action',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Relabel configuration.' })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const RelabelStepSchema = Schema.StructWithRest(
  Schema.Struct({ rule: ConfigSchema, output: LabelsSchema, keep: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['rule', 'output', 'keep'].includes(key)),
    ),
  )
  .annotate({
    description: 'Relabel step showing the rule, output, and whether the target was kept.',
  })

export type RelabelStep = Schema.Schema.Type<typeof RelabelStepSchema>

export const RelabelStepsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ steps: Schema.Array(RelabelStepSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['steps'].includes(key))))
  .annotate({ description: 'Relabeling steps response.' })

export type RelabelStepsResponse = Schema.Schema.Type<typeof RelabelStepsResponseSchema>

export const TargetRelabelStepsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: RelabelStepsResponseSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for target relabel steps endpoint.' })

export type TargetRelabelStepsOutputBody = Schema.Schema.Type<
  typeof TargetRelabelStepsOutputBodySchema
>

export const RuleGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'Name of the rule group.' }),
    file: Schema.String.annotate({ description: 'File containing the rule group.' }),
    rules: Schema.Array(Schema.Struct({}).annotate({ description: 'Rule definition.' })).annotate({
      description: 'Rules in this group.',
    }),
    interval: Schema.Number.annotate({ description: 'Evaluation interval in seconds.' }),
    limit: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Maximum number of alerts for this group.' }),
    evaluationTime: Schema.Number.annotate({
      description: 'Time taken to evaluate the group in seconds.',
    }),
    lastEvaluation: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the last evaluation.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'file', 'rules', 'interval', 'limit', 'evaluationTime', 'lastEvaluation'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Rule group information.' })

export type RuleGroup = Schema.Schema.Type<typeof RuleGroupSchema>

export const RuleDiscoverySchema = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.Array(RuleGroupSchema),
    groupNextToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Pagination token for the next page of groups.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groups', 'groupNextToken'].includes(key)),
    ),
  )
  .annotate({ description: 'Rule discovery information containing all rule groups.' })

export type RuleDiscovery = Schema.Schema.Type<typeof RuleDiscoverySchema>

export const RulesOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: RuleDiscoverySchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for rules endpoint.' })

export type RulesOutputBody = Schema.Schema.Type<typeof RulesOutputBodySchema>

export const AlertSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: LabelsSchema,
    annotations: LabelsSchema,
    state: Schema.String.annotate({
      description: 'State of the alert (pending, firing, or inactive).',
    }),
    value: Schema.String.annotate({ description: 'Value of the alert expression.' }),
    activeAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp when the alert became active.' }),
    ),
    keepFiringSince: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp since the alert has been kept firing.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['labels', 'annotations', 'state', 'value', 'activeAt', 'keepFiringSince'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Alert information.' })

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertDiscoverySchema = Schema.StructWithRest(
  Schema.Struct({ alerts: Schema.Array(AlertSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['alerts'].includes(key))))
  .annotate({ description: 'Alert discovery information containing all active alerts.' })

export type AlertDiscovery = Schema.Schema.Type<typeof AlertDiscoverySchema>

export const AlertsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: AlertDiscoverySchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for alerts endpoint.' })

export type AlertsOutputBody = Schema.Schema.Type<typeof AlertsOutputBodySchema>

export const AlertmanagerTargetSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.annotate({ description: 'URL of the Alertmanager instance.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ description: 'Alertmanager target information.' })

export type AlertmanagerTarget = Schema.Schema.Type<typeof AlertmanagerTargetSchema>

export const AlertmanagerDiscoverySchema = Schema.StructWithRest(
  Schema.Struct({
    activeAlertmanagers: Schema.Array(AlertmanagerTargetSchema),
    droppedAlertmanagers: Schema.Array(AlertmanagerTargetSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['activeAlertmanagers', 'droppedAlertmanagers'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Alertmanager discovery information including active and dropped instances.',
  })

export type AlertmanagerDiscovery = Schema.Schema.Type<typeof AlertmanagerDiscoverySchema>

export const AlertmanagersOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: AlertmanagerDiscoverySchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for alertmanagers endpoint.' })

export type AlertmanagersOutputBody = Schema.Schema.Type<typeof AlertmanagersOutputBodySchema>

export const StatusConfigDataSchema = Schema.StructWithRest(
  Schema.Struct({
    yaml: Schema.String.annotate({ description: 'Prometheus configuration in YAML format.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['yaml'].includes(key))))
  .annotate({ description: 'Prometheus configuration.' })

export type StatusConfigData = Schema.Schema.Type<typeof StatusConfigDataSchema>

export const StatusConfigOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: StatusConfigDataSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for status config endpoint.' })

export type StatusConfigOutputBody = Schema.Schema.Type<typeof StatusConfigOutputBodySchema>

export const RuntimeInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    startTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    CWD: Schema.String,
    hostname: Schema.String,
    serverTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    reloadConfigSuccess: Schema.Boolean,
    lastConfigTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    corruptionCount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    goroutineCount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    GOMAXPROCS: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    GOMEMLIMIT: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    GOGC: Schema.String,
    GODEBUG: Schema.String,
    storageRetention: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'startTime',
          'CWD',
          'hostname',
          'serverTime',
          'reloadConfigSuccess',
          'lastConfigTime',
          'corruptionCount',
          'goroutineCount',
          'GOMAXPROCS',
          'GOMEMLIMIT',
          'GOGC',
          'GODEBUG',
          'storageRetention',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Prometheus runtime information.' })

export type RuntimeInfo = Schema.Schema.Type<typeof RuntimeInfoSchema>

export const StatusRuntimeInfoOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: RuntimeInfoSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for status runtime info endpoint.' })

export type StatusRuntimeInfoOutputBody = Schema.Schema.Type<
  typeof StatusRuntimeInfoOutputBodySchema
>

export const PrometheusVersionSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.String,
    revision: Schema.String,
    branch: Schema.String,
    buildUser: Schema.String,
    buildDate: Schema.String,
    goVersion: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['version', 'revision', 'branch', 'buildUser', 'buildDate', 'goVersion'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Prometheus version information.' })

export type PrometheusVersion = Schema.Schema.Type<typeof PrometheusVersionSchema>

export const StatusBuildInfoOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: PrometheusVersionSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for status build info endpoint.' })

export type StatusBuildInfoOutputBody = Schema.Schema.Type<typeof StatusBuildInfoOutputBodySchema>

export const StatusFlagsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Record(Schema.String, Schema.String),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for status flags endpoint.' })

export type StatusFlagsOutputBody = Schema.Schema.Type<typeof StatusFlagsOutputBodySchema>

export const HeadStatsSchema = Schema.StructWithRest(
  Schema.Struct({
    numSeries: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    numLabelPairs: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    chunkCount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    minTime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    maxTime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['numSeries', 'numLabelPairs', 'chunkCount', 'minTime', 'maxTime'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'TSDB head statistics.' })

export type HeadStats = Schema.Schema.Type<typeof HeadStatsSchema>

export const TSDBStatSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String,
    value: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'TSDB statistic.' })

export type TSDBStat = Schema.Schema.Type<typeof TSDBStatSchema>

export const TSDBStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    headStats: HeadStatsSchema,
    seriesCountByMetricName: Schema.Array(TSDBStatSchema),
    labelValueCountByLabelName: Schema.Array(TSDBStatSchema),
    memoryInBytesByLabelName: Schema.Array(TSDBStatSchema),
    seriesCountByLabelValuePair: Schema.Array(TSDBStatSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'headStats',
          'seriesCountByMetricName',
          'labelValueCountByLabelName',
          'memoryInBytesByLabelName',
          'seriesCountByLabelValuePair',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'TSDB status information.' })

export type TSDBStatus = Schema.Schema.Type<typeof TSDBStatusSchema>

export const StatusTSDBOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: TSDBStatusSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for status TSDB endpoint.' })

export type StatusTSDBOutputBody = Schema.Schema.Type<typeof StatusTSDBOutputBodySchema>

export const BlockDescSchema = Schema.StructWithRest(
  Schema.Struct({
    ulid: Schema.String,
    minTime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    maxTime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ulid', 'minTime', 'maxTime'].includes(key)),
    ),
  )
  .annotate({ description: 'Block descriptor.' })

export type BlockDesc = Schema.Schema.Type<typeof BlockDescSchema>

export const BlockStatsSchema = Schema.StructWithRest(
  Schema.Struct({
    numSamples: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    numSeries: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    numChunks: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    numTombstones: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    numFloatSamples: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    numHistogramSamples: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'numSamples',
          'numSeries',
          'numChunks',
          'numTombstones',
          'numFloatSamples',
          'numHistogramSamples',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Block statistics.' })

export type BlockStats = Schema.Schema.Type<typeof BlockStatsSchema>

export const BlockMetaCompactionSchema = Schema.StructWithRest(
  Schema.Struct({
    level: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    sources: Schema.optionalKey(Schema.Array(Schema.String)),
    parents: Schema.optionalKey(Schema.Array(BlockDescSchema)),
    failed: Schema.optionalKey(Schema.Boolean),
    deletable: Schema.optionalKey(Schema.Boolean),
    hints: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['level', 'sources', 'parents', 'failed', 'deletable', 'hints'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Block compaction metadata.' })

export type BlockMetaCompaction = Schema.Schema.Type<typeof BlockMetaCompactionSchema>

export const BlockMetaSchema = Schema.StructWithRest(
  Schema.Struct({
    ulid: Schema.String,
    minTime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    maxTime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    stats: Schema.optionalKey(BlockStatsSchema),
    compaction: BlockMetaCompactionSchema,
    version: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ulid', 'minTime', 'maxTime', 'stats', 'compaction', 'version'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Block metadata.' })

export type BlockMeta = Schema.Schema.Type<typeof BlockMetaSchema>

export const StatusTSDBBlocksDataSchema = Schema.StructWithRest(
  Schema.Struct({ blocks: Schema.Array(BlockMetaSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['blocks'].includes(key))))
  .annotate({ description: 'TSDB blocks information.' })

export type StatusTSDBBlocksData = Schema.Schema.Type<typeof StatusTSDBBlocksDataSchema>

export const StatusTSDBBlocksOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: StatusTSDBBlocksDataSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for status TSDB blocks endpoint.' })

export type StatusTSDBBlocksOutputBody = Schema.Schema.Type<typeof StatusTSDBBlocksOutputBodySchema>

export const StatusWALReplayDataSchema = Schema.StructWithRest(
  Schema.Struct({
    min: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    max: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    current: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['min', 'max', 'current'].includes(key)),
    ),
  )
  .annotate({ description: 'WAL replay status.' })

export type StatusWALReplayData = Schema.Schema.Type<typeof StatusWALReplayDataSchema>

export const StatusWALReplayOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: StatusWALReplayDataSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for status WAL replay endpoint.' })

export type StatusWALReplayOutputBody = Schema.Schema.Type<typeof StatusWALReplayOutputBodySchema>

export const StatusSelfMetricsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Unknown.annotate({
      description: 'Response data (structure varies by endpoint).',
      jsonSchemaExamples: [{ result: 'ok' }],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Generic response body.' })

export type StatusSelfMetricsOutputBody = Schema.Schema.Type<
  typeof StatusSelfMetricsOutputBodySchema
>

export const DeleteSeriesOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body containing only status.' })

export type DeleteSeriesOutputBody = Schema.Schema.Type<typeof DeleteSeriesOutputBodySchema>

export const CleanTombstonesOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body containing only status.' })

export type CleanTombstonesOutputBody = Schema.Schema.Type<typeof CleanTombstonesOutputBodySchema>

export const DataStructSchema = Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ description: 'Generic data structure with a name field.' })

export type DataStruct = Schema.Schema.Type<typeof DataStructSchema>

export const SnapshotOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: DataStructSchema,
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body for snapshot endpoint.' })

export type SnapshotOutputBody = Schema.Schema.Type<typeof SnapshotOutputBodySchema>

export const NotificationSchema = Schema.StructWithRest(
  Schema.Struct({
    text: Schema.String,
    date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    active: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['text', 'date', 'active'].includes(key)),
    ),
  )
  .annotate({ description: 'Server notification.' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationsOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Array(NotificationSchema).annotate({
      jsonSchemaExamples: [
        [{ active: true, date: '2023-07-21T20:00:00.000Z', text: 'Server is running' }],
      ],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Response body with an array of notifications.' })

export type NotificationsOutputBody = Schema.Schema.Type<typeof NotificationsOutputBodySchema>

export const FeaturesOutputBodySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['success', 'error']).annotate({
      description: 'Response status.',
      jsonSchemaExamples: ['success'],
    }),
    data: Schema.Unknown.annotate({
      description: 'Response data (structure varies by endpoint).',
      jsonSchemaExamples: [{ result: 'ok' }],
    }),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      }),
    ),
    infos: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Only set if there were info-level annotations while executing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'data', 'warnings', 'infos'].includes(key)),
    ),
  )
  .annotate({ description: 'Generic response body.' })

export type FeaturesOutputBody = Schema.Schema.Type<typeof FeaturesOutputBodySchema>

export const getQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      time: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      query: Schema.String,
      timeout: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      lookback_delta: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      stats: Schema.optionalKey(Schema.String),
      cost: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      max_series: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_samples_read: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_query_duration: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryOutputBodySchema),
})

export const postQueryHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.String.annotate({
          description: 'Form field: The PromQL query to execute.',
          jsonSchemaExamples: ['up'],
        }),
        time: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: The evaluation timestamp (optional, defaults to current time).',
            jsonSchemaExamples: ['2023-07-21T20:10:51.781Z'],
          }),
        ),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Form field: The maximum number of metrics to return.',
            jsonSchemaExamples: [100],
          }),
        ),
        timeout: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
        lookback_delta: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: Override the lookback period for this query (optional).',
            jsonSchemaExamples: ['5m'],
          }),
        ),
        stats: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
            jsonSchemaExamples: ['all'],
          }),
        ),
        cost: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
            }),
        ),
        max_series: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [1000],
          }),
        ),
        max_samples_read: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [100000],
          }),
        ),
        max_query_duration: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'query',
              'time',
              'limit',
              'timeout',
              'lookback_delta',
              'stats',
              'cost',
              'max_series',
              'max_samples_read',
              'max_query_duration',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'POST request body for instant query.' }),
  ),
  response: Schema.toStandardSchemaV1(QueryOutputBodySchema),
})

export const getQueryRangeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      start: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'RFC3339 timestamp.' }),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Unix timestamp in seconds.' }),
      ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      end: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'RFC3339 timestamp.' }),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Unix timestamp in seconds.' }),
      ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      step: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ).annotate({
          description:
            'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
        }),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Fractional number of seconds.' }),
      ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      query: Schema.String,
      timeout: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      lookback_delta: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      stats: Schema.optionalKey(Schema.String),
      cost: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      max_series: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_samples_read: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_query_duration: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryRangeOutputBodySchema),
})

export const postQueryRangeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.String.annotate({
          description: 'Form field: The query to execute.',
          jsonSchemaExamples: ['rate(http_requests_total[5m])'],
        }),
        start: Schema.String.annotate({
          description: 'Form field: The start time of the query.',
          jsonSchemaExamples: ['2023-07-21T20:10:30.781Z'],
        }),
        end: Schema.String.annotate({
          description: 'Form field: The end time of the query.',
          jsonSchemaExamples: ['2023-07-21T20:20:30.781Z'],
        }),
        step: Schema.String.annotate({
          description: 'Form field: The step size of the query.',
          jsonSchemaExamples: ['15s'],
        }),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Form field: The maximum number of metrics to return.',
            jsonSchemaExamples: [100],
          }),
        ),
        timeout: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
        lookback_delta: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: Override the lookback period for this query (optional).',
            jsonSchemaExamples: ['5m'],
          }),
        ),
        stats: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
            jsonSchemaExamples: ['all'],
          }),
        ),
        cost: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
            }),
        ),
        max_series: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [1000],
          }),
        ),
        max_samples_read: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [100000],
          }),
        ),
        max_query_duration: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'query',
              'start',
              'end',
              'step',
              'limit',
              'timeout',
              'lookback_delta',
              'stats',
              'cost',
              'max_series',
              'max_samples_read',
              'max_query_duration',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'POST request body for range query.' }),
  ),
  response: Schema.toStandardSchemaV1(QueryRangeOutputBodySchema),
})

export const getQueryCostHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      query: Schema.String,
      timeout: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      lookback_delta: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      stats: Schema.optionalKey(Schema.String),
      cost: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      max_series: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_samples_read: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_query_duration: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryCostOutputBodySchema),
})

export const postQueryCostHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.String.annotate({
          description: 'Form field: The PromQL query to estimate.',
          jsonSchemaExamples: ['up'],
        }),
        time: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: The evaluation timestamp (optional, defaults to current time).',
            jsonSchemaExamples: ['2023-07-21T20:10:51.781Z'],
          }),
        ),
        timeout: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
        lookback_delta: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: Override the lookback period for this query (optional).',
            jsonSchemaExamples: ['5m'],
          }),
        ),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
            jsonSchemaExamples: [100],
          }),
        ),
        stats: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
            jsonSchemaExamples: ['all'],
          }),
        ),
        cost: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
            }),
        ),
        max_series: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [1000],
          }),
        ),
        max_samples_read: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [100000],
          }),
        ),
        max_query_duration: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'query',
              'time',
              'timeout',
              'lookback_delta',
              'limit',
              'stats',
              'cost',
              'max_series',
              'max_samples_read',
              'max_query_duration',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'POST request body for instant query cost estimation.' }),
  ),
  response: Schema.toStandardSchemaV1(QueryCostOutputBodySchema),
})

export const getQueryRangeCostHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'RFC3339 timestamp.' }),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Unix timestamp in seconds.' }),
      ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      end: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'RFC3339 timestamp.' }),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Unix timestamp in seconds.' }),
      ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      step: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ).annotate({
          description:
            'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
        }),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Fractional number of seconds.' }),
      ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      query: Schema.String,
      timeout: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      lookback_delta: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      stats: Schema.optionalKey(Schema.String),
      cost: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      max_series: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_samples_read: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      max_query_duration: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'Fractional number of seconds.' }),
        ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryCostOutputBodySchema),
})

export const postQueryRangeCostHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.String.annotate({
          description: 'Form field: The PromQL query to estimate.',
          jsonSchemaExamples: ['rate(http_requests_total[5m])'],
        }),
        start: Schema.String.annotate({
          description: 'Form field: The start time of the query.',
          jsonSchemaExamples: ['2023-07-21T20:10:30.781Z'],
        }),
        end: Schema.String.annotate({
          description: 'Form field: The end time of the query.',
          jsonSchemaExamples: ['2023-07-21T20:20:30.781Z'],
        }),
        step: Schema.String.annotate({
          description: 'Form field: The step size of the query.',
          jsonSchemaExamples: ['15s'],
        }),
        timeout: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
        lookback_delta: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: Override the lookback period for this query (optional).',
            jsonSchemaExamples: ['5m'],
          }),
        ),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
            jsonSchemaExamples: [100],
          }),
        ),
        stats: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
            jsonSchemaExamples: ['all'],
          }),
        ),
        cost: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
            }),
        ),
        max_series: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [1000],
          }),
        ),
        max_samples_read: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
            jsonSchemaExamples: [100000],
          }),
        ),
        max_query_duration: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
            jsonSchemaExamples: ['30s'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'query',
              'start',
              'end',
              'step',
              'timeout',
              'lookback_delta',
              'limit',
              'stats',
              'cost',
              'max_series',
              'max_samples_read',
              'max_query_duration',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'POST request body for range query cost estimation.' }),
  ),
  response: Schema.toStandardSchemaV1(QueryCostOutputBodySchema),
})

export const getQueryExemplarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      query: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryExemplarsOutputBodySchema),
})

export const postQueryExemplarsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(QueryExemplarsPostInputBodySchema),
  response: Schema.toStandardSchemaV1(QueryExemplarsOutputBodySchema),
})

export const getFormatQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(FormatQueryOutputBodySchema),
})

export const postFormatQueryHandler = defineHandler({
  form: Schema.toStandardSchemaV1(FormatQueryPostInputBodySchema),
  response: Schema.toStandardSchemaV1(FormatQueryOutputBodySchema),
})

export const getParseQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(ParseQueryOutputBodySchema),
})

export const postParseQueryHandler = defineHandler({
  form: Schema.toStandardSchemaV1(ParseQueryPostInputBodySchema),
  response: Schema.toStandardSchemaV1(ParseQueryOutputBodySchema),
})

export const getLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      'match[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelsOutputBodySchema),
})

export const postLabelsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        start: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The start time of the query.',
            jsonSchemaExamples: ['2023-07-21T20:00:00.000Z'],
          }),
        ),
        end: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The end time of the query.',
            jsonSchemaExamples: ['2023-07-21T21:00:00.000Z'],
          }),
        ),
        'match[]': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'Form field: Series selector argument that selects the series from which to read the label names.',
            jsonSchemaExamples: [['{job="prometheus"}']],
          }),
        ),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Form field: The maximum number of label names to return.',
            jsonSchemaExamples: [100],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['start', 'end', 'match[]', 'limit'].includes(key)),
        ),
      )
      .annotate({ description: 'POST request body for labels query.' }),
  ),
  response: Schema.toStandardSchemaV1(LabelsOutputBodySchema),
})

export const getLabelNameValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      'match[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelValuesOutputBodySchema),
})

export const getSearchMetricNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'match[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'search[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      search_expr: Schema.optionalKey(Schema.String),
      fuzz_threshold: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fuzz_alg: Schema.optionalKey(
        Schema.Literals(['subsequence', 'jarowinkler']).annotate({
          jsonSchemaExamples: ['subsequence'],
        }),
      ),
      case_sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      sort_by: Schema.optionalKey(
        Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
      ),
      sort_dir: Schema.optionalKey(
        Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      include_score: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      include_metadata: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
      batch_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
    }),
  ),
})

export const postSearchMetricNamesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        'match[]': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description: 'Form field: Series selector argument used to scope metric discovery.',
            jsonSchemaExamples: [['{job="prometheus"}']],
          }),
        ),
        'search[]': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'Form field: One or more search terms matched against metric names (OR logic).',
            jsonSchemaExamples: [['http_req']],
          }),
        ),
        search_expr: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
            jsonSchemaExamples: ['http AND NOT bucket'],
          }),
        ),
        fuzz_threshold: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
            jsonSchemaExamples: [80],
          }),
        ),
        fuzz_alg: Schema.optionalKey(
          Schema.Literals(['subsequence', 'jarowinkler']).annotate({
            description:
              'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
            jsonSchemaExamples: ['subsequence'],
          }),
        ),
        case_sensitive: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
        ),
        sort_by: Schema.optionalKey(
          Schema.Literals(['alpha', 'score']).annotate({
            description:
              'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
            jsonSchemaExamples: ['alpha'],
          }),
        ),
        sort_dir: Schema.optionalKey(
          Schema.Literals(['asc', 'dsc']).annotate({
            description:
              'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
            jsonSchemaExamples: ['asc'],
          }),
        ),
        include_score: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Form field: Include the relevance score in each result record.',
            }),
        ),
        start: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The start time of the query.',
            jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
          }),
        ),
        end: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The end time of the query.',
            jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
          }),
        ),
        limit: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
          .annotate({
            description: 'Form field: The maximum number of results to return.',
            jsonSchemaExamples: [20],
          }),
        batch_size: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
          .annotate({
            description:
              'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
            jsonSchemaExamples: [20],
          }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
          }),
        ),
        include_metadata: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Form field: Include metric metadata in each result.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'match[]',
              'search[]',
              'search_expr',
              'fuzz_threshold',
              'fuzz_alg',
              'case_sensitive',
              'sort_by',
              'sort_dir',
              'include_score',
              'start',
              'end',
              'limit',
              'batch_size',
              'cursor',
              'include_metadata',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'POST request body for metric name search.' }),
  ),
})

export const getSearchLabelNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'match[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'search[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      search_expr: Schema.optionalKey(Schema.String),
      fuzz_threshold: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fuzz_alg: Schema.optionalKey(
        Schema.Literals(['subsequence', 'jarowinkler']).annotate({
          jsonSchemaExamples: ['subsequence'],
        }),
      ),
      case_sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      sort_by: Schema.optionalKey(
        Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
      ),
      sort_dir: Schema.optionalKey(
        Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      include_score: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
      batch_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
    }),
  ),
})

export const postSearchLabelNamesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        'match[]': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description: 'Form field: Series selector argument used to scope label discovery.',
            jsonSchemaExamples: [['{__name__="up"}']],
          }),
        ),
        'search[]': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'Form field: One or more search terms matched against label names (OR logic).',
            jsonSchemaExamples: [['inst']],
          }),
        ),
        search_expr: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
            jsonSchemaExamples: ['inst OR job'],
          }),
        ),
        fuzz_threshold: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
            jsonSchemaExamples: [80],
          }),
        ),
        fuzz_alg: Schema.optionalKey(
          Schema.Literals(['subsequence', 'jarowinkler']).annotate({
            description:
              'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
            jsonSchemaExamples: ['subsequence'],
          }),
        ),
        case_sensitive: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
        ),
        sort_by: Schema.optionalKey(
          Schema.Literals(['alpha', 'score']).annotate({
            description:
              'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
            jsonSchemaExamples: ['alpha'],
          }),
        ),
        sort_dir: Schema.optionalKey(
          Schema.Literals(['asc', 'dsc']).annotate({
            description:
              'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
            jsonSchemaExamples: ['asc'],
          }),
        ),
        include_score: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Form field: Include the relevance score in each result record.',
            }),
        ),
        start: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The start time of the query.',
            jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
          }),
        ),
        end: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The end time of the query.',
            jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
          }),
        ),
        limit: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
          .annotate({
            description: 'Form field: The maximum number of results to return.',
            jsonSchemaExamples: [20],
          }),
        batch_size: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
          .annotate({
            description:
              'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
            jsonSchemaExamples: [20],
          }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'match[]',
              'search[]',
              'search_expr',
              'fuzz_threshold',
              'fuzz_alg',
              'case_sensitive',
              'sort_by',
              'sort_dir',
              'include_score',
              'start',
              'end',
              'limit',
              'batch_size',
              'cursor',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'POST request body for label name search.' }),
  ),
})

export const getSearchLabelValuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      label: Schema.optionalKey(Schema.String),
      'match[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'search[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      search_expr: Schema.optionalKey(Schema.String),
      fuzz_threshold: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fuzz_alg: Schema.optionalKey(
        Schema.Literals(['subsequence', 'jarowinkler']).annotate({
          jsonSchemaExamples: ['subsequence'],
        }),
      ),
      case_sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      sort_by: Schema.optionalKey(
        Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
      ),
      sort_dir: Schema.optionalKey(
        Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      include_score: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
      batch_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
    }),
  ),
})

export const postSearchLabelValuesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        label: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Label name whose values should be searched. Required unless cursor is set.',
            jsonSchemaExamples: ['instance'],
          }),
        ),
        'match[]': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'Form field: Series selector argument used to scope label value discovery.',
            jsonSchemaExamples: [['up']],
          }),
        ),
        'search[]': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'Form field: One or more search terms matched against label values (OR logic).',
            jsonSchemaExamples: [['909']],
          }),
        ),
        search_expr: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
            jsonSchemaExamples: ['909 AND NOT 9091'],
          }),
        ),
        fuzz_threshold: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
            jsonSchemaExamples: [80],
          }),
        ),
        fuzz_alg: Schema.optionalKey(
          Schema.Literals(['subsequence', 'jarowinkler']).annotate({
            description:
              'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
            jsonSchemaExamples: ['subsequence'],
          }),
        ),
        case_sensitive: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
        ),
        sort_by: Schema.optionalKey(
          Schema.Literals(['alpha', 'score']).annotate({
            description:
              'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
            jsonSchemaExamples: ['alpha'],
          }),
        ),
        sort_dir: Schema.optionalKey(
          Schema.Literals(['asc', 'dsc']).annotate({
            description:
              'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
            jsonSchemaExamples: ['asc'],
          }),
        ),
        include_score: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Form field: Include the relevance score in each result record.',
            }),
        ),
        start: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The start time of the query.',
            jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
          }),
        ),
        end: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The end time of the query.',
            jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
          }),
        ),
        limit: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
          .annotate({
            description: 'Form field: The maximum number of results to return.',
            jsonSchemaExamples: [20],
          }),
        batch_size: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
          .annotate({
            description:
              'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
            jsonSchemaExamples: [20],
          }),
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'label',
              'match[]',
              'search[]',
              'search_expr',
              'fuzz_threshold',
              'fuzz_alg',
              'case_sensitive',
              'sort_by',
              'sort_dir',
              'include_score',
              'start',
              'end',
              'limit',
              'batch_size',
              'cursor',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'POST request body for label value search.' }),
  ),
})

export const getSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      'match[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesOutputBodySchema),
})

export const postSeriesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        start: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The start time of the query.',
            jsonSchemaExamples: ['2023-07-21T20:00:00.000Z'],
          }),
        ),
        end: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Form field: The end time of the query.',
            jsonSchemaExamples: ['2023-07-21T21:00:00.000Z'],
          }),
        ),
        'match[]': Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description: 'Form field: Series selector argument that selects the series to return.',
          jsonSchemaExamples: [['{job="prometheus"}']],
        }),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Form field: The maximum number of series to return.',
            jsonSchemaExamples: [100],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['start', 'end', 'match[]', 'limit'].includes(key)),
        ),
      )
      .annotate({ description: 'POST request body for series query.' }),
  ),
  response: Schema.toStandardSchemaV1(SeriesOutputBodySchema),
})

export const getMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      limit_per_metric: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      metric: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetadataOutputBodySchema),
})

export const getScrapePoolsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ScrapePoolsOutputBodySchema),
})

export const getScrapePoolsConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ scrapePool: Schema.String })),
  response: Schema.toStandardSchemaV1(ScrapePoolConfigOutputBodySchema),
})

export const getTargetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scrapePool: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetsOutputBodySchema),
})

export const getTargetsMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      match_target: Schema.optionalKey(Schema.String),
      metric: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetMetadataOutputBodySchema),
})

export const getTargetsRelabelStepsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ scrapePool: Schema.String, labels: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TargetRelabelStepsOutputBodySchema),
})

export const getRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      'rule_name[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'rule_group[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'file[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'match[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude_alerts: Schema.optionalKey(Schema.String),
      group_limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      group_next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RulesOutputBodySchema),
})

export const getAlertsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AlertsOutputBodySchema),
})

export const getAlertmanagersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AlertmanagersOutputBodySchema),
})

export const getStatusConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusConfigOutputBodySchema),
})

export const getStatusRuntimeinfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusRuntimeInfoOutputBodySchema),
})

export const getStatusBuildinfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusBuildInfoOutputBodySchema),
})

export const getStatusFlagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusFlagsOutputBodySchema),
})

export const getStatusTsdbHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatusTSDBOutputBodySchema),
})

export const getStatusTsdbBlocksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusTSDBBlocksOutputBodySchema),
})

export const getStatusWalreplayHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusWALReplayOutputBodySchema),
})

export const getStatusSelfMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ metric_name_pattern: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StatusSelfMetricsOutputBodySchema),
})

export const putAdminTsdbDeleteSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'match[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteSeriesOutputBodySchema),
})

export const postAdminTsdbDeleteSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'match[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      start: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'RFC3339 timestamp.' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Unix timestamp in seconds.' }),
        ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteSeriesOutputBodySchema),
})

export const putAdminTsdbCleanTombstonesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CleanTombstonesOutputBodySchema),
})

export const postAdminTsdbCleanTombstonesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CleanTombstonesOutputBodySchema),
})

export const putAdminTsdbSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ skip_head: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SnapshotOutputBodySchema),
})

export const postAdminTsdbSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ skip_head: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SnapshotOutputBodySchema),
})

export const postReadHandler = defineHandler({})

export const postWriteHandler = defineHandler({})

export const postOtlpV1MetricsHandler = defineHandler({})

export const getNotificationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NotificationsOutputBodySchema),
})

export const getFeaturesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FeaturesOutputBodySchema),
})
