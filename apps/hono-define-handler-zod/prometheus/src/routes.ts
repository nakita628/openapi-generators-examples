import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    errorType: z
      .string()
      .meta({ description: 'Type of error that occurred.', examples: ['bad_data'] }),
    error: z
      .string()
      .meta({ description: 'Human-readable error message.', examples: ['invalid parameter'] }),
  })
  .meta({ description: 'Error response.' })

export type Error = z.infer<typeof ErrorSchema>

export const LabelsSchema = z
  .any()
  .meta({ description: 'Label set represented as a key-value map.' })

export type Labels = z.infer<typeof LabelsSchema>

export const FloatSampleSchema = z
  .strictObject({
    metric: LabelsSchema,
    value: z
      .array(z.xor([z.number(), z.string()]))
      .length(2)
      .meta({
        description: 'Timestamp and float value as [unixTimestamp, stringValue].',
        examples: [[1767436620, '1']],
      }),
  })
  .meta({ description: 'A sample with a float value.' })

export type FloatSample = z.infer<typeof FloatSampleSchema>

export const HistogramValueSchema = z
  .strictObject({
    count: z.string().meta({ description: 'Total count of observations.' }),
    sum: z.string().meta({ description: 'Sum of all observed values.' }),
    buckets: z
      .array(z.array(z.xor([z.number(), z.string()])))
      .meta({ description: 'Histogram buckets as [boundary_rule, lower, upper, count].' })
      .exactOptional(),
  })
  .meta({ description: 'Native histogram value representation.' })

export type HistogramValue = z.infer<typeof HistogramValueSchema>

export const HistogramSampleSchema = z
  .strictObject({
    metric: LabelsSchema,
    histogram: z
      .array(z.xor([z.number(), HistogramValueSchema]))
      .length(2)
      .meta({
        description: 'Timestamp and histogram value as [unixTimestamp, histogramObject].',
        examples: [[1767436620, { buckets: [], count: '60', sum: '120' }]],
      }),
  })
  .meta({ description: 'A sample with a native histogram value.' })

export type HistogramSample = z.infer<typeof HistogramSampleSchema>

export const QueryStatsSchema = z
  .object({
    timings: z
      .object({
        evalTotalTime: z
          .number()
          .meta({ description: 'Total evaluation time in seconds.' })
          .exactOptional(),
        resultSortTime: z
          .number()
          .meta({ description: 'Time spent sorting results in seconds.' })
          .exactOptional(),
        queryPreparationTime: z
          .number()
          .meta({ description: 'Query preparation time in seconds.' })
          .exactOptional(),
        innerEvalTime: z
          .number()
          .meta({ description: 'Inner evaluation time in seconds.' })
          .exactOptional(),
        execQueueTime: z
          .number()
          .meta({ description: 'Execution queue wait time in seconds.' })
          .exactOptional(),
        execTotalTime: z
          .number()
          .meta({ description: 'Total execution time in seconds.' })
          .exactOptional(),
      })
      .exactOptional(),
    samples: z
      .object({
        totalQueryableSamples: z
          .int()
          .meta({
            description:
              'Logical underlying sample consumption, including subqueries but excluding their materialized results. Overlapping windows can count the same sample repeatedly.',
          })
          .exactOptional(),
        peakSamples: z
          .int()
          .meta({ description: 'Peak number of samples in memory.' })
          .exactOptional(),
        totalQueryableSamplesPerStep: z
          .array(
            z
              .array(z.number())
              .length(2)
              .meta({ description: 'Timestamp and sample count as [timestamp, count].' }),
          )
          .meta({
            description:
              'Logical underlying sample consumption per step (only included with stats=all).',
          })
          .exactOptional(),
        seriesTouched: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Number of series consumed during execution, summed across selectors. Repeated selectors can count the same series more than once.',
          })
          .exactOptional(),
        samplesRead: z
          .int()
          .meta({
            description:
              'Evaluator input samples, counting only new points across overlapping range-vector windows. With query-cost enabled, includes all evaluated subquery steps; otherwise only consumed windows. Not physical storage I/O.',
          })
          .exactOptional(),
        samplesReadPerStep: z
          .array(
            z
              .array(z.number())
              .length(2)
              .meta({ description: 'Timestamp and sample count as [timestamp, count].' }),
          )
          .meta({
            description:
              'Samples read per step (only included with stats=all when per-step stats enabled).',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Query execution statistics (included when the stats query parameter is provided).',
  })

export type QueryStats = z.infer<typeof QueryStatsSchema>

export const CostEstimateSchema = z
  .strictObject({
    seriesTouched: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Estimated series reads, summed across explicit selectors. Shared series may be counted repeatedly; implicit info() reads are omitted with a warning.',
      }),
    samplesRead: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Storage input in sample units: one per float, weighted by in-memory size for native histograms.',
      }),
  })
  .meta({
    description:
      'Estimated storage input. Values may overestimate or underestimate actual cost; warnings identify incomplete estimates.',
  })

export type CostEstimate = z.infer<typeof CostEstimateSchema>

export const ActualCostSchema = z
  .strictObject({
    seriesTouched: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of series the query loaded, summed per selector. Series shared between selectors may be counted more than once, so this is an upper bound.',
      }),
    samplesRead: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Samples read by the evaluator in the engine's sample units; the same quantity as the samplesRead query statistic.",
      }),
    peakSamples: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Highest number of samples held in memory at once. Omitted when zero.' })
      .exactOptional(),
  })
  .meta({ description: 'Actual resource cost measured while the query executed.' })

export type ActualCost = z.infer<typeof ActualCostSchema>

export const QueryCostComparisonSchema = z
  .strictObject({ estimated: CostEstimateSchema, actual: ActualCostSchema })
  .meta({
    description:
      'Estimated storage input paired with the actual cost measured during execution. The estimated cost has no peakSamples; the actual cost includes it. Requires the query-cost feature flag (--enable-feature=query-cost).',
  })

export type QueryCostComparison = z.infer<typeof QueryCostComparisonSchema>

export const FloatSeriesSchema = z
  .strictObject({
    metric: LabelsSchema,
    values: z
      .array(z.array(z.xor([z.number(), z.string()])).length(2))
      .meta({ description: 'Array of [timestamp, stringValue] pairs for float values.' }),
  })
  .meta({ description: 'A time series with float values.' })

export type FloatSeries = z.infer<typeof FloatSeriesSchema>

export const HistogramSeriesSchema = z
  .strictObject({
    metric: LabelsSchema,
    histograms: z
      .array(z.array(z.xor([z.number(), HistogramValueSchema])).length(2))
      .meta({ description: 'Array of [timestamp, histogramObject] pairs for histogram values.' }),
  })
  .meta({ description: 'A time series with native histogram values.' })

export type HistogramSeries = z.infer<typeof HistogramSeriesSchema>

export const QueryDataSchema = z
  .union([
    z.strictObject({
      resultType: z.literal('vector'),
      result: z
        .array(z.union([FloatSampleSchema, HistogramSampleSchema]))
        .meta({ description: 'Array of samples (either float or histogram).' }),
      stats: QueryStatsSchema.exactOptional(),
      cost: QueryCostComparisonSchema.exactOptional(),
    }),
    z.strictObject({
      resultType: z.literal('matrix'),
      result: z
        .array(z.union([FloatSeriesSchema, HistogramSeriesSchema]))
        .meta({ description: 'Array of time series (either float or histogram).' }),
      stats: QueryStatsSchema.exactOptional(),
      cost: QueryCostComparisonSchema.exactOptional(),
    }),
    z.strictObject({
      resultType: z.literal('scalar'),
      result: z
        .array(z.xor([z.number(), z.string()]))
        .length(2)
        .meta({ description: 'Scalar value as [timestamp, stringValue].' }),
      stats: QueryStatsSchema.exactOptional(),
      cost: QueryCostComparisonSchema.exactOptional(),
    }),
    z.strictObject({
      resultType: z.literal('string'),
      result: z
        .array(z.string())
        .length(2)
        .meta({ description: 'String value as [timestamp, stringValue].' }),
      stats: QueryStatsSchema.exactOptional(),
      cost: QueryCostComparisonSchema.exactOptional(),
    }),
  ])
  .meta({
    description: "Query result data. The structure of 'result' depends on 'resultType'.",
    examples: [
      {
        result: [{ metric: { __name__: 'up', job: 'prometheus' }, value: [1627845600, '1'] }],
        resultType: 'vector',
      },
    ],
  })

export type QueryData = z.infer<typeof QueryDataSchema>

export const QueryOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: QueryDataSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for instant query.' })

export type QueryOutputBody = z.infer<typeof QueryOutputBodySchema>

export const QueryRangeOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: QueryDataSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for range query.' })

export type QueryRangeOutputBody = z.infer<typeof QueryRangeOutputBodySchema>

export const QueryPostInputBodySchema = z
  .strictObject({
    query: z
      .string()
      .meta({ description: 'Form field: The PromQL query to execute.', examples: ['up'] }),
    time: z
      .string()
      .meta({
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
        examples: ['2023-07-21T20:10:51.781Z'],
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Form field: The maximum number of metrics to return.',
        examples: [100],
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      })
      .exactOptional(),
    lookback_delta: z
      .string()
      .meta({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      })
      .exactOptional(),
    stats: z
      .string()
      .meta({
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
        examples: ['all'],
      })
      .exactOptional(),
    cost: z
      .boolean()
      .meta({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      })
      .exactOptional(),
    max_series: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      })
      .exactOptional(),
    max_samples_read: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      })
      .exactOptional(),
    max_query_duration: z
      .string()
      .meta({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for instant query.' })

export type QueryPostInputBody = z.infer<typeof QueryPostInputBodySchema>

export const QueryRangePostInputBodySchema = z
  .strictObject({
    query: z
      .string()
      .meta({
        description: 'Form field: The query to execute.',
        examples: ['rate(http_requests_total[5m])'],
      }),
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:10:30.781Z'],
      }),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T20:20:30.781Z'],
      }),
    step: z
      .string()
      .meta({ description: 'Form field: The step size of the query.', examples: ['15s'] }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Form field: The maximum number of metrics to return.',
        examples: [100],
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      })
      .exactOptional(),
    lookback_delta: z
      .string()
      .meta({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      })
      .exactOptional(),
    stats: z
      .string()
      .meta({
        description:
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
        examples: ['all'],
      })
      .exactOptional(),
    cost: z
      .boolean()
      .meta({
        description:
          'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
      })
      .exactOptional(),
    max_series: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      })
      .exactOptional(),
    max_samples_read: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      })
      .exactOptional(),
    max_query_duration: z
      .string()
      .meta({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for range query.' })

export type QueryRangePostInputBody = z.infer<typeof QueryRangePostInputBodySchema>

export const QueryExemplarsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .any()
      .meta({
        description: 'Response data (structure varies by endpoint).',
        examples: [{ result: 'ok' }],
      }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Generic response body.' })

export type QueryExemplarsOutputBody = z.infer<typeof QueryExemplarsOutputBodySchema>

export const QueryExemplarsPostInputBodySchema = z
  .strictObject({
    query: z
      .string()
      .meta({
        description: 'Form field: The query to execute.',
        examples: ['http_requests_total'],
      }),
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:00:00.000Z'],
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T21:00:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for exemplars query.' })

export type QueryExemplarsPostInputBody = z.infer<typeof QueryExemplarsPostInputBodySchema>

export const FormatQueryOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .string()
      .meta({
        description: 'Formatted query string.',
        examples: ['sum by(status) (rate(http_requests_total[5m]))'],
      }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for format query endpoint.' })

export type FormatQueryOutputBody = z.infer<typeof FormatQueryOutputBodySchema>

export const FormatQueryPostInputBodySchema = z
  .strictObject({
    query: z
      .string()
      .meta({
        description: 'Form field: The query to format.',
        examples: ['sum(rate(http_requests_total[5m])) by (status)'],
      }),
  })
  .meta({ description: 'POST request body for format query.' })

export type FormatQueryPostInputBody = z.infer<typeof FormatQueryPostInputBodySchema>

export const ParseQueryOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .any()
      .meta({
        description: 'Response data (structure varies by endpoint).',
        examples: [{ result: 'ok' }],
      }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Generic response body.' })

export type ParseQueryOutputBody = z.infer<typeof ParseQueryOutputBodySchema>

export const ParseQueryPostInputBodySchema = z
  .strictObject({
    query: z
      .string()
      .meta({
        description: 'Form field: The query to parse.',
        examples: ['sum(rate(http_requests_total[5m]))'],
      }),
  })
  .meta({ description: 'POST request body for parse query.' })

export type ParseQueryPostInputBody = z.infer<typeof ParseQueryPostInputBodySchema>

export const QueryCostDataSchema = z
  .strictObject({ estimate: CostEstimateSchema })
  .meta({ description: 'Estimated cost of a query computed without executing it.' })

export type QueryCostData = z.infer<typeof QueryCostDataSchema>

export const QueryCostOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: QueryCostDataSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for query cost estimation.' })

export type QueryCostOutputBody = z.infer<typeof QueryCostOutputBodySchema>

export const QueryCostPostInputBodySchema = z
  .strictObject({
    query: z
      .string()
      .meta({ description: 'Form field: The PromQL query to estimate.', examples: ['up'] }),
    time: z
      .string()
      .meta({
        description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
        examples: ['2023-07-21T20:10:51.781Z'],
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      })
      .exactOptional(),
    lookback_delta: z
      .string()
      .meta({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
        examples: [100],
      })
      .exactOptional(),
    stats: z
      .string()
      .meta({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
        examples: ['all'],
      })
      .exactOptional(),
    cost: z
      .boolean()
      .meta({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      })
      .exactOptional(),
    max_series: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      })
      .exactOptional(),
    max_samples_read: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      })
      .exactOptional(),
    max_query_duration: z
      .string()
      .meta({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for instant query cost estimation.' })

export type QueryCostPostInputBody = z.infer<typeof QueryCostPostInputBodySchema>

export const QueryRangeCostPostInputBodySchema = z
  .strictObject({
    query: z
      .string()
      .meta({
        description: 'Form field: The PromQL query to estimate.',
        examples: ['rate(http_requests_total[5m])'],
      }),
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:10:30.781Z'],
      }),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T20:20:30.781Z'],
      }),
    step: z
      .string()
      .meta({ description: 'Form field: The step size of the query.', examples: ['15s'] }),
    timeout: z
      .string()
      .meta({
        description:
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        examples: ['30s'],
      })
      .exactOptional(),
    lookback_delta: z
      .string()
      .meta({
        description: 'Form field: Override the lookback period for this query (optional).',
        examples: ['5m'],
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
        examples: [100],
      })
      .exactOptional(),
    stats: z
      .string()
      .meta({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
        examples: ['all'],
      })
      .exactOptional(),
    cost: z
      .boolean()
      .meta({
        description:
          'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
      })
      .exactOptional(),
    max_series: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        examples: [1000],
      })
      .exactOptional(),
    max_samples_read: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        examples: [100000],
      })
      .exactOptional(),
    max_query_duration: z
      .string()
      .meta({
        description:
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        examples: ['30s'],
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for range query cost estimation.' })

export type QueryRangeCostPostInputBody = z.infer<typeof QueryRangeCostPostInputBodySchema>

export const LabelsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z.array(z.string()).meta({ examples: [['__name__', 'job', 'instance']] }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body with an array of strings.' })

export type LabelsOutputBody = z.infer<typeof LabelsOutputBodySchema>

export const LabelsPostInputBodySchema = z
  .strictObject({
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:00:00.000Z'],
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T21:00:00.000Z'],
      })
      .exactOptional(),
    'match[]': z
      .array(z.string())
      .meta({
        description:
          'Form field: Series selector argument that selects the series from which to read the label names.',
        examples: [['{job="prometheus"}']],
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Form field: The maximum number of label names to return.',
        examples: [100],
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for labels query.' })

export type LabelsPostInputBody = z.infer<typeof LabelsPostInputBodySchema>

export const LabelValuesOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z.array(z.string()).meta({ examples: [['__name__', 'job', 'instance']] }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body with an array of strings.' })

export type LabelValuesOutputBody = z.infer<typeof LabelValuesOutputBodySchema>

export const SearchMetricNamesPostInputBodySchema = z
  .strictObject({
    'match[]': z
      .array(z.string())
      .meta({
        description: 'Form field: Series selector argument used to scope metric discovery.',
        examples: [['{job="prometheus"}']],
      })
      .exactOptional(),
    'search[]': z
      .array(z.string())
      .meta({
        description:
          'Form field: One or more search terms matched against metric names (OR logic).',
        examples: [['http_req']],
      })
      .exactOptional(),
    search_expr: z
      .string()
      .meta({
        description:
          'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        examples: ['http AND NOT bucket'],
      })
      .exactOptional(),
    fuzz_threshold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        examples: [80],
      })
      .exactOptional(),
    fuzz_alg: z
      .enum(['subsequence', 'jarowinkler'])
      .meta({
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        examples: ['subsequence'],
      })
      .exactOptional(),
    case_sensitive: z
      .boolean()
      .meta({ description: 'Form field: Whether matching is case-sensitive.' })
      .exactOptional(),
    sort_by: z
      .enum(['alpha', 'score'])
      .meta({
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        examples: ['alpha'],
      })
      .exactOptional(),
    sort_dir: z
      .enum(['asc', 'dsc'])
      .meta({
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        examples: ['asc'],
      })
      .exactOptional(),
    include_score: z
      .boolean()
      .meta({ description: 'Form field: Include the relevance score in each result record.' })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2026-01-02T12:37:00.000Z'],
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2026-01-02T13:37:00.000Z'],
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(100n)
      .meta({ description: 'Form field: The maximum number of results to return.', examples: [20] })
      .exactOptional(),
    batch_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(100n)
      .meta({
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        examples: [20],
      })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      })
      .exactOptional(),
    include_metadata: z
      .boolean()
      .meta({ description: 'Form field: Include metric metadata in each result.' })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for metric name search.' })

export type SearchMetricNamesPostInputBody = z.infer<typeof SearchMetricNamesPostInputBodySchema>

export const SearchLabelNamesPostInputBodySchema = z
  .strictObject({
    'match[]': z
      .array(z.string())
      .meta({
        description: 'Form field: Series selector argument used to scope label discovery.',
        examples: [['{__name__="up"}']],
      })
      .exactOptional(),
    'search[]': z
      .array(z.string())
      .meta({
        description: 'Form field: One or more search terms matched against label names (OR logic).',
        examples: [['inst']],
      })
      .exactOptional(),
    search_expr: z
      .string()
      .meta({
        description:
          'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        examples: ['inst OR job'],
      })
      .exactOptional(),
    fuzz_threshold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        examples: [80],
      })
      .exactOptional(),
    fuzz_alg: z
      .enum(['subsequence', 'jarowinkler'])
      .meta({
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        examples: ['subsequence'],
      })
      .exactOptional(),
    case_sensitive: z
      .boolean()
      .meta({ description: 'Form field: Whether matching is case-sensitive.' })
      .exactOptional(),
    sort_by: z
      .enum(['alpha', 'score'])
      .meta({
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        examples: ['alpha'],
      })
      .exactOptional(),
    sort_dir: z
      .enum(['asc', 'dsc'])
      .meta({
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        examples: ['asc'],
      })
      .exactOptional(),
    include_score: z
      .boolean()
      .meta({ description: 'Form field: Include the relevance score in each result record.' })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2026-01-02T12:37:00.000Z'],
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2026-01-02T13:37:00.000Z'],
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(100n)
      .meta({ description: 'Form field: The maximum number of results to return.', examples: [20] })
      .exactOptional(),
    batch_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(100n)
      .meta({
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        examples: [20],
      })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for label name search.' })

export type SearchLabelNamesPostInputBody = z.infer<typeof SearchLabelNamesPostInputBodySchema>

export const SearchLabelValuesPostInputBodySchema = z
  .strictObject({
    label: z
      .string()
      .meta({
        description:
          'Form field: Label name whose values should be searched. Required unless cursor is set.',
        examples: ['instance'],
      })
      .exactOptional(),
    'match[]': z
      .array(z.string())
      .meta({
        description: 'Form field: Series selector argument used to scope label value discovery.',
        examples: [['up']],
      })
      .exactOptional(),
    'search[]': z
      .array(z.string())
      .meta({
        description:
          'Form field: One or more search terms matched against label values (OR logic).',
        examples: [['909']],
      })
      .exactOptional(),
    search_expr: z
      .string()
      .meta({
        description:
          'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
        examples: ['909 AND NOT 9091'],
      })
      .exactOptional(),
    fuzz_threshold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
        examples: [80],
      })
      .exactOptional(),
    fuzz_alg: z
      .enum(['subsequence', 'jarowinkler'])
      .meta({
        description:
          'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
        examples: ['subsequence'],
      })
      .exactOptional(),
    case_sensitive: z
      .boolean()
      .meta({ description: 'Form field: Whether matching is case-sensitive.' })
      .exactOptional(),
    sort_by: z
      .enum(['alpha', 'score'])
      .meta({
        description:
          'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
        examples: ['alpha'],
      })
      .exactOptional(),
    sort_dir: z
      .enum(['asc', 'dsc'])
      .meta({
        description:
          'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
        examples: ['asc'],
      })
      .exactOptional(),
    include_score: z
      .boolean()
      .meta({ description: 'Form field: Include the relevance score in each result record.' })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2026-01-02T12:37:00.000Z'],
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2026-01-02T13:37:00.000Z'],
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(100n)
      .meta({ description: 'Form field: The maximum number of results to return.', examples: [20] })
      .exactOptional(),
    batch_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(100n)
      .meta({
        description:
          'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
        examples: [20],
      })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for label value search.' })

export type SearchLabelValuesPostInputBody = z.infer<typeof SearchLabelValuesPostInputBodySchema>

export const SeriesOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .array(LabelsSchema)
      .meta({ examples: [[{ __name__: 'up', instance: 'localhost:9090', job: 'prometheus' }]] }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body with an array of label sets.' })

export type SeriesOutputBody = z.infer<typeof SeriesOutputBodySchema>

export const SeriesPostInputBodySchema = z
  .strictObject({
    start: z
      .string()
      .meta({
        description: 'Form field: The start time of the query.',
        examples: ['2023-07-21T20:00:00.000Z'],
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description: 'Form field: The end time of the query.',
        examples: ['2023-07-21T21:00:00.000Z'],
      })
      .exactOptional(),
    'match[]': z
      .array(z.string())
      .meta({
        description: 'Form field: Series selector argument that selects the series to return.',
        examples: [['{job="prometheus"}']],
      }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Form field: The maximum number of series to return.', examples: [100] })
      .exactOptional(),
  })
  .meta({ description: 'POST request body for series query.' })

export type SeriesPostInputBody = z.infer<typeof SeriesPostInputBodySchema>

export const MetadataSchema = z
  .strictObject({
    type: z
      .string()
      .meta({ description: 'Metric type (counter, gauge, histogram, summary, or untyped).' }),
    unit: z.string().meta({ description: 'Unit of the metric.' }),
    help: z.string().meta({ description: 'Help text describing the metric.' }),
  })
  .meta({ description: 'Metric metadata.' })

export type Metadata = z.infer<typeof MetadataSchema>

export const MetadataOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z.record(z.string(), z.array(MetadataSchema)),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for metadata endpoint.' })

export type MetadataOutputBody = z.infer<typeof MetadataOutputBodySchema>

export const MetricMetadataSchema = z
  .strictObject({
    target: LabelsSchema,
    metric: z.string().meta({ description: 'Metric name.' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Metric type (counter, gauge, histogram, summary, or untyped).' }),
    help: z.string().meta({ description: 'Help text describing the metric.' }),
    unit: z.string().meta({ description: 'Unit of the metric.' }),
  })
  .meta({ description: 'Target metric metadata.' })

export type MetricMetadata = z.infer<typeof MetricMetadataSchema>

export const TargetSchema = z
  .strictObject({
    discoveredLabels: LabelsSchema,
    labels: LabelsSchema,
    scrapePool: z.string().meta({ description: 'Name of the scrape pool.' }),
    scrapeUrl: z.string().meta({ description: 'URL of the target.' }),
    globalUrl: z.string().meta({ description: 'Global URL of the target.' }),
    lastError: z.string().meta({ description: 'Last error message from scraping.' }),
    lastScrape: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last scrape.' }),
    lastScrapeDuration: z.number().meta({ description: 'Duration of the last scrape in seconds.' }),
    health: z.string().meta({ description: 'Health status of the target (up, down, or unknown).' }),
    scrapeInterval: z.string().meta({ description: 'Scrape interval for this target.' }),
    scrapeTimeout: z.string().meta({ description: 'Scrape timeout for this target.' }),
  })
  .meta({ description: 'Scrape target information.' })

export type Target = z.infer<typeof TargetSchema>

export const DroppedTargetSchema = z
  .strictObject({
    discoveredLabels: LabelsSchema,
    scrapePool: z.string().meta({ description: 'Name of the scrape pool.' }),
  })
  .meta({ description: 'Dropped target information.' })

export type DroppedTarget = z.infer<typeof DroppedTargetSchema>

export const TargetDiscoverySchema = z
  .strictObject({
    activeTargets: z.array(TargetSchema),
    droppedTargets: z.array(DroppedTargetSchema),
    droppedTargetCounts: z.record(
      z.string(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ),
  })
  .meta({ description: 'Target discovery information including active and dropped targets.' })

export type TargetDiscovery = z.infer<typeof TargetDiscoverySchema>

export const TargetsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: TargetDiscoverySchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for targets endpoint.' })

export type TargetsOutputBody = z.infer<typeof TargetsOutputBodySchema>

export const TargetMetadataOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .array(MetricMetadataSchema)
      .meta({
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
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body with an array of metric metadata.' })

export type TargetMetadataOutputBody = z.infer<typeof TargetMetadataOutputBodySchema>

export const ScrapePoolsDiscoverySchema = z
  .strictObject({ scrapePools: z.array(z.string()) })
  .meta({ description: 'List of all configured scrape pools.' })

export type ScrapePoolsDiscovery = z.infer<typeof ScrapePoolsDiscoverySchema>

export const ScrapePoolsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: ScrapePoolsDiscoverySchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for scrape pools endpoint.' })

export type ScrapePoolsOutputBody = z.infer<typeof ScrapePoolsOutputBodySchema>

export const ScrapePoolConfigDataSchema = z
  .strictObject({
    yaml: z.string().meta({ description: 'Effective scrape pool configuration in YAML format.' }),
  })
  .meta({ description: 'Effective configuration for a scrape pool.' })

export type ScrapePoolConfigData = z.infer<typeof ScrapePoolConfigDataSchema>

export const ScrapePoolConfigOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: ScrapePoolConfigDataSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for scrape pool config endpoint.' })

export type ScrapePoolConfigOutputBody = z.infer<typeof ScrapePoolConfigOutputBodySchema>

export const ConfigSchema = z
  .strictObject({
    source_labels: z
      .array(z.string())
      .meta({ description: 'Source labels for relabeling.' })
      .exactOptional(),
    separator: z
      .string()
      .meta({ description: 'Separator for source label values.' })
      .exactOptional(),
    regex: z.string().meta({ description: 'Regular expression for matching.' }).exactOptional(),
    modulus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Modulus for hash-based relabeling.' })
      .exactOptional(),
    target_label: z.string().meta({ description: 'Target label name.' }).exactOptional(),
    replacement: z.string().meta({ description: 'Replacement value.' }).exactOptional(),
    action: z.string().meta({ description: 'Relabel action.' }).exactOptional(),
  })
  .meta({ description: 'Relabel configuration.' })

export type Config = z.infer<typeof ConfigSchema>

export const RelabelStepSchema = z
  .strictObject({ rule: ConfigSchema, output: LabelsSchema, keep: z.boolean() })
  .meta({ description: 'Relabel step showing the rule, output, and whether the target was kept.' })

export type RelabelStep = z.infer<typeof RelabelStepSchema>

export const RelabelStepsResponseSchema = z
  .strictObject({ steps: z.array(RelabelStepSchema) })
  .meta({ description: 'Relabeling steps response.' })

export type RelabelStepsResponse = z.infer<typeof RelabelStepsResponseSchema>

export const TargetRelabelStepsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: RelabelStepsResponseSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for target relabel steps endpoint.' })

export type TargetRelabelStepsOutputBody = z.infer<typeof TargetRelabelStepsOutputBodySchema>

export const RuleGroupSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Name of the rule group.' }),
    file: z.string().meta({ description: 'File containing the rule group.' }),
    rules: z
      .array(z.object({}).meta({ description: 'Rule definition.' }))
      .meta({ description: 'Rules in this group.' }),
    interval: z.number().meta({ description: 'Evaluation interval in seconds.' }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of alerts for this group.' }),
    evaluationTime: z
      .number()
      .meta({ description: 'Time taken to evaluate the group in seconds.' }),
    lastEvaluation: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last evaluation.' }),
  })
  .meta({ description: 'Rule group information.' })

export type RuleGroup = z.infer<typeof RuleGroupSchema>

export const RuleDiscoverySchema = z
  .strictObject({
    groups: z.array(RuleGroupSchema),
    groupNextToken: z
      .string()
      .meta({ description: 'Pagination token for the next page of groups.' })
      .exactOptional(),
  })
  .meta({ description: 'Rule discovery information containing all rule groups.' })

export type RuleDiscovery = z.infer<typeof RuleDiscoverySchema>

export const RulesOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: RuleDiscoverySchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for rules endpoint.' })

export type RulesOutputBody = z.infer<typeof RulesOutputBodySchema>

export const AlertSchema = z
  .strictObject({
    labels: LabelsSchema,
    annotations: LabelsSchema,
    state: z.string().meta({ description: 'State of the alert (pending, firing, or inactive).' }),
    value: z.string().meta({ description: 'Value of the alert expression.' }),
    activeAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the alert became active.' })
      .exactOptional(),
    keepFiringSince: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp since the alert has been kept firing.' })
      .exactOptional(),
  })
  .meta({ description: 'Alert information.' })

export type Alert = z.infer<typeof AlertSchema>

export const AlertDiscoverySchema = z
  .strictObject({ alerts: z.array(AlertSchema) })
  .meta({ description: 'Alert discovery information containing all active alerts.' })

export type AlertDiscovery = z.infer<typeof AlertDiscoverySchema>

export const AlertsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: AlertDiscoverySchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for alerts endpoint.' })

export type AlertsOutputBody = z.infer<typeof AlertsOutputBodySchema>

export const AlertmanagerTargetSchema = z
  .strictObject({ url: z.string().meta({ description: 'URL of the Alertmanager instance.' }) })
  .meta({ description: 'Alertmanager target information.' })

export type AlertmanagerTarget = z.infer<typeof AlertmanagerTargetSchema>

export const AlertmanagerDiscoverySchema = z
  .strictObject({
    activeAlertmanagers: z.array(AlertmanagerTargetSchema),
    droppedAlertmanagers: z.array(AlertmanagerTargetSchema),
  })
  .meta({
    description: 'Alertmanager discovery information including active and dropped instances.',
  })

export type AlertmanagerDiscovery = z.infer<typeof AlertmanagerDiscoverySchema>

export const AlertmanagersOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: AlertmanagerDiscoverySchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for alertmanagers endpoint.' })

export type AlertmanagersOutputBody = z.infer<typeof AlertmanagersOutputBodySchema>

export const StatusConfigDataSchema = z
  .strictObject({
    yaml: z.string().meta({ description: 'Prometheus configuration in YAML format.' }),
  })
  .meta({ description: 'Prometheus configuration.' })

export type StatusConfigData = z.infer<typeof StatusConfigDataSchema>

export const StatusConfigOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: StatusConfigDataSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for status config endpoint.' })

export type StatusConfigOutputBody = z.infer<typeof StatusConfigOutputBodySchema>

export const RuntimeInfoSchema = z
  .strictObject({
    startTime: z.iso.datetime({ offset: true }),
    CWD: z.string(),
    hostname: z.string(),
    serverTime: z.iso.datetime({ offset: true }),
    reloadConfigSuccess: z.boolean(),
    lastConfigTime: z.iso.datetime({ offset: true }),
    corruptionCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    goroutineCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    GOMAXPROCS: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    GOMEMLIMIT: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    GOGC: z.string(),
    GODEBUG: z.string(),
    storageRetention: z.string(),
  })
  .meta({ description: 'Prometheus runtime information.' })

export type RuntimeInfo = z.infer<typeof RuntimeInfoSchema>

export const StatusRuntimeInfoOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: RuntimeInfoSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for status runtime info endpoint.' })

export type StatusRuntimeInfoOutputBody = z.infer<typeof StatusRuntimeInfoOutputBodySchema>

export const PrometheusVersionSchema = z
  .strictObject({
    version: z.string(),
    revision: z.string(),
    branch: z.string(),
    buildUser: z.string(),
    buildDate: z.string(),
    goVersion: z.string(),
  })
  .meta({ description: 'Prometheus version information.' })

export type PrometheusVersion = z.infer<typeof PrometheusVersionSchema>

export const StatusBuildInfoOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: PrometheusVersionSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for status build info endpoint.' })

export type StatusBuildInfoOutputBody = z.infer<typeof StatusBuildInfoOutputBodySchema>

export const StatusFlagsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z.record(z.string(), z.string()),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for status flags endpoint.' })

export type StatusFlagsOutputBody = z.infer<typeof StatusFlagsOutputBodySchema>

export const HeadStatsSchema = z
  .strictObject({
    numSeries: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    numLabelPairs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    chunkCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    minTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    maxTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ description: 'TSDB head statistics.' })

export type HeadStats = z.infer<typeof HeadStatsSchema>

export const TSDBStatSchema = z
  .strictObject({
    name: z.string(),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ description: 'TSDB statistic.' })

export type TSDBStat = z.infer<typeof TSDBStatSchema>

export const TSDBStatusSchema = z
  .strictObject({
    headStats: HeadStatsSchema,
    seriesCountByMetricName: z.array(TSDBStatSchema),
    labelValueCountByLabelName: z.array(TSDBStatSchema),
    memoryInBytesByLabelName: z.array(TSDBStatSchema),
    seriesCountByLabelValuePair: z.array(TSDBStatSchema),
  })
  .meta({ description: 'TSDB status information.' })

export type TSDBStatus = z.infer<typeof TSDBStatusSchema>

export const StatusTSDBOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: TSDBStatusSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for status TSDB endpoint.' })

export type StatusTSDBOutputBody = z.infer<typeof StatusTSDBOutputBodySchema>

export const BlockDescSchema = z
  .strictObject({
    ulid: z.string(),
    minTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    maxTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ description: 'Block descriptor.' })

export type BlockDesc = z.infer<typeof BlockDescSchema>

export const BlockStatsSchema = z
  .strictObject({
    numSamples: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    numSeries: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    numChunks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    numTombstones: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    numFloatSamples: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    numHistogramSamples: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Block statistics.' })

export type BlockStats = z.infer<typeof BlockStatsSchema>

export const BlockMetaCompactionSchema = z
  .strictObject({
    level: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    sources: z.array(z.string()).exactOptional(),
    parents: z.array(BlockDescSchema).exactOptional(),
    failed: z.boolean().exactOptional(),
    deletable: z.boolean().exactOptional(),
    hints: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Block compaction metadata.' })

export type BlockMetaCompaction = z.infer<typeof BlockMetaCompactionSchema>

export const BlockMetaSchema = z
  .strictObject({
    ulid: z.string(),
    minTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    maxTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    stats: BlockStatsSchema.exactOptional(),
    compaction: BlockMetaCompactionSchema,
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ description: 'Block metadata.' })

export type BlockMeta = z.infer<typeof BlockMetaSchema>

export const StatusTSDBBlocksDataSchema = z
  .strictObject({ blocks: z.array(BlockMetaSchema) })
  .meta({ description: 'TSDB blocks information.' })

export type StatusTSDBBlocksData = z.infer<typeof StatusTSDBBlocksDataSchema>

export const StatusTSDBBlocksOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: StatusTSDBBlocksDataSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for status TSDB blocks endpoint.' })

export type StatusTSDBBlocksOutputBody = z.infer<typeof StatusTSDBBlocksOutputBodySchema>

export const StatusWALReplayDataSchema = z
  .strictObject({
    min: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    max: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    current: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ description: 'WAL replay status.' })

export type StatusWALReplayData = z.infer<typeof StatusWALReplayDataSchema>

export const StatusWALReplayOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: StatusWALReplayDataSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for status WAL replay endpoint.' })

export type StatusWALReplayOutputBody = z.infer<typeof StatusWALReplayOutputBodySchema>

export const StatusSelfMetricsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .any()
      .meta({
        description: 'Response data (structure varies by endpoint).',
        examples: [{ result: 'ok' }],
      }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Generic response body.' })

export type StatusSelfMetricsOutputBody = z.infer<typeof StatusSelfMetricsOutputBodySchema>

export const DeleteSeriesOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body containing only status.' })

export type DeleteSeriesOutputBody = z.infer<typeof DeleteSeriesOutputBodySchema>

export const CleanTombstonesOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body containing only status.' })

export type CleanTombstonesOutputBody = z.infer<typeof CleanTombstonesOutputBodySchema>

export const DataStructSchema = z
  .strictObject({ name: z.string() })
  .meta({ description: 'Generic data structure with a name field.' })

export type DataStruct = z.infer<typeof DataStructSchema>

export const SnapshotOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: DataStructSchema,
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for snapshot endpoint.' })

export type SnapshotOutputBody = z.infer<typeof SnapshotOutputBodySchema>

export const NotificationSchema = z
  .strictObject({ text: z.string(), date: z.iso.datetime({ offset: true }), active: z.boolean() })
  .meta({ description: 'Server notification.' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationsOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .array(NotificationSchema)
      .meta({
        examples: [[{ active: true, date: '2023-07-21T20:00:00.000Z', text: 'Server is running' }]],
      }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body with an array of notifications.' })

export type NotificationsOutputBody = z.infer<typeof NotificationsOutputBodySchema>

export const FeaturesOutputBodySchema = z
  .strictObject({
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'Response status.', examples: ['success'] }),
    data: z
      .any()
      .meta({
        description: 'Response data (structure varies by endpoint).',
        examples: [{ result: 'ok' }],
      }),
    warnings: z
      .array(z.string())
      .meta({
        description:
          'Only set if there were warnings while executing the request. There will still be data in the data field.',
      })
      .exactOptional(),
    infos: z
      .array(z.string())
      .meta({
        description: 'Only set if there were info-level annotations while executing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Generic response body.' })

export type FeaturesOutputBody = z.infer<typeof FeaturesOutputBodySchema>

export const getQueryHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    time: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    query: z.string(),
    timeout: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    lookback_delta: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    stats: z.string().exactOptional(),
    cost: z.stringbool().exactOptional(),
    max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_query_duration: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
  }),
  response: QueryOutputBodySchema,
})

export const postQueryHandler = defineHandler({
  form: z
    .strictObject({
      query: z
        .string()
        .meta({ description: 'Form field: The PromQL query to execute.', examples: ['up'] }),
      time: z
        .string()
        .meta({
          description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
          examples: ['2023-07-21T20:10:51.781Z'],
        })
        .exactOptional(),
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description: 'Form field: The maximum number of metrics to return.',
          examples: [100],
        })
        .exactOptional(),
      timeout: z
        .string()
        .meta({
          description:
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          examples: ['30s'],
        })
        .exactOptional(),
      lookback_delta: z
        .string()
        .meta({
          description: 'Form field: Override the lookback period for this query (optional).',
          examples: ['5m'],
        })
        .exactOptional(),
      stats: z
        .string()
        .meta({
          description:
            "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
          examples: ['all'],
        })
        .exactOptional(),
      cost: z
        .stringbool()
        .meta({
          description:
            'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
        })
        .exactOptional(),
      max_series: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          examples: [1000],
        })
        .exactOptional(),
      max_samples_read: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          examples: [100000],
        })
        .exactOptional(),
      max_query_duration: z
        .string()
        .meta({
          description:
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          examples: ['30s'],
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for instant query.' }),
  response: QueryOutputBodySchema,
})

export const getQueryRangeHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
    step: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' }),
    query: z.string(),
    timeout: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    lookback_delta: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    stats: z.string().exactOptional(),
    cost: z.stringbool().exactOptional(),
    max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_query_duration: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
  }),
  response: QueryRangeOutputBodySchema,
})

export const postQueryRangeHandler = defineHandler({
  form: z
    .strictObject({
      query: z
        .string()
        .meta({
          description: 'Form field: The query to execute.',
          examples: ['rate(http_requests_total[5m])'],
        }),
      start: z
        .string()
        .meta({
          description: 'Form field: The start time of the query.',
          examples: ['2023-07-21T20:10:30.781Z'],
        }),
      end: z
        .string()
        .meta({
          description: 'Form field: The end time of the query.',
          examples: ['2023-07-21T20:20:30.781Z'],
        }),
      step: z
        .string()
        .meta({ description: 'Form field: The step size of the query.', examples: ['15s'] }),
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description: 'Form field: The maximum number of metrics to return.',
          examples: [100],
        })
        .exactOptional(),
      timeout: z
        .string()
        .meta({
          description:
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          examples: ['30s'],
        })
        .exactOptional(),
      lookback_delta: z
        .string()
        .meta({
          description: 'Form field: Override the lookback period for this query (optional).',
          examples: ['5m'],
        })
        .exactOptional(),
      stats: z
        .string()
        .meta({
          description:
            "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
          examples: ['all'],
        })
        .exactOptional(),
      cost: z
        .stringbool()
        .meta({
          description:
            'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
        })
        .exactOptional(),
      max_series: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          examples: [1000],
        })
        .exactOptional(),
      max_samples_read: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          examples: [100000],
        })
        .exactOptional(),
      max_query_duration: z
        .string()
        .meta({
          description:
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          examples: ['30s'],
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for range query.' }),
  response: QueryRangeOutputBodySchema,
})

export const getQueryCostHandler = defineHandler({
  query: z.object({
    time: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    query: z.string(),
    timeout: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    lookback_delta: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    stats: z.string().exactOptional(),
    cost: z.stringbool().exactOptional(),
    max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_query_duration: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
  }),
  response: QueryCostOutputBodySchema,
})

export const postQueryCostHandler = defineHandler({
  form: z
    .strictObject({
      query: z
        .string()
        .meta({ description: 'Form field: The PromQL query to estimate.', examples: ['up'] }),
      time: z
        .string()
        .meta({
          description: 'Form field: The evaluation timestamp (optional, defaults to current time).',
          examples: ['2023-07-21T20:10:51.781Z'],
        })
        .exactOptional(),
      timeout: z
        .string()
        .meta({
          description:
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          examples: ['30s'],
        })
        .exactOptional(),
      lookback_delta: z
        .string()
        .meta({
          description: 'Form field: Override the lookback period for this query (optional).',
          examples: ['5m'],
        })
        .exactOptional(),
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
          examples: [100],
        })
        .exactOptional(),
      stats: z
        .string()
        .meta({
          description:
            'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
          examples: ['all'],
        })
        .exactOptional(),
      cost: z
        .stringbool()
        .meta({
          description:
            'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
        })
        .exactOptional(),
      max_series: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          examples: [1000],
        })
        .exactOptional(),
      max_samples_read: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          examples: [100000],
        })
        .exactOptional(),
      max_query_duration: z
        .string()
        .meta({
          description:
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          examples: ['30s'],
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for instant query cost estimation.' }),
  response: QueryCostOutputBodySchema,
})

export const getQueryRangeCostHandler = defineHandler({
  query: z.object({
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
    step: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' }),
    query: z.string(),
    timeout: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    lookback_delta: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    stats: z.string().exactOptional(),
    cost: z.stringbool().exactOptional(),
    max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    max_query_duration: z
      .union([
        z.iso
          .duration()
          .meta({
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Fractional number of seconds.' }),
      ])
      .meta({ description: 'Duration in human-readable or numeric format.' })
      .exactOptional(),
  }),
  response: QueryCostOutputBodySchema,
})

export const postQueryRangeCostHandler = defineHandler({
  form: z
    .strictObject({
      query: z
        .string()
        .meta({
          description: 'Form field: The PromQL query to estimate.',
          examples: ['rate(http_requests_total[5m])'],
        }),
      start: z
        .string()
        .meta({
          description: 'Form field: The start time of the query.',
          examples: ['2023-07-21T20:10:30.781Z'],
        }),
      end: z
        .string()
        .meta({
          description: 'Form field: The end time of the query.',
          examples: ['2023-07-21T20:20:30.781Z'],
        }),
      step: z
        .string()
        .meta({ description: 'Form field: The step size of the query.', examples: ['15s'] }),
      timeout: z
        .string()
        .meta({
          description:
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
          examples: ['30s'],
        })
        .exactOptional(),
      lookback_delta: z
        .string()
        .meta({
          description: 'Form field: Override the lookback period for this query (optional).',
          examples: ['5m'],
        })
        .exactOptional(),
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
          examples: [100],
        })
        .exactOptional(),
      stats: z
        .string()
        .meta({
          description:
            'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
          examples: ['all'],
        })
        .exactOptional(),
      cost: z
        .stringbool()
        .meta({
          description:
            'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
        })
        .exactOptional(),
      max_series: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          examples: [1000],
        })
        .exactOptional(),
      max_samples_read: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          examples: [100000],
        })
        .exactOptional(),
      max_query_duration: z
        .string()
        .meta({
          description:
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
          examples: ['30s'],
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for range query cost estimation.' }),
  response: QueryCostOutputBodySchema,
})

export const getQueryExemplarsHandler = defineHandler({
  query: z.object({
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    query: z.string(),
  }),
  response: QueryExemplarsOutputBodySchema,
})

export const postQueryExemplarsHandler = defineHandler({
  form: QueryExemplarsPostInputBodySchema,
  response: QueryExemplarsOutputBodySchema,
})

export const getFormatQueryHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: FormatQueryOutputBodySchema,
})

export const postFormatQueryHandler = defineHandler({
  form: FormatQueryPostInputBodySchema,
  response: FormatQueryOutputBodySchema,
})

export const getParseQueryHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: ParseQueryOutputBodySchema,
})

export const postParseQueryHandler = defineHandler({
  form: ParseQueryPostInputBodySchema,
  response: ParseQueryOutputBodySchema,
})

export const getLabelsHandler = defineHandler({
  query: z.object({
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    'match[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: LabelsOutputBodySchema,
})

export const postLabelsHandler = defineHandler({
  form: z
    .strictObject({
      start: z
        .string()
        .meta({
          description: 'Form field: The start time of the query.',
          examples: ['2023-07-21T20:00:00.000Z'],
        })
        .exactOptional(),
      end: z
        .string()
        .meta({
          description: 'Form field: The end time of the query.',
          examples: ['2023-07-21T21:00:00.000Z'],
        })
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Form field: Series selector argument that selects the series from which to read the label names.',
          examples: [['{job="prometheus"}']],
        })
        .exactOptional(),
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description: 'Form field: The maximum number of label names to return.',
          examples: [100],
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for labels query.' }),
  response: LabelsOutputBodySchema,
})

export const getLabelNameValuesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    'match[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: LabelValuesOutputBodySchema,
})

export const getSearchMetricNamesHandler = defineHandler({
  query: z.object({
    'match[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'search[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    search_expr: z.string().exactOptional(),
    fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fuzz_alg: z
      .enum(['subsequence', 'jarowinkler'])
      .meta({ examples: ['subsequence'] })
      .exactOptional(),
    case_sensitive: z.stringbool().exactOptional(),
    sort_by: z
      .enum(['alpha', 'score'])
      .meta({ examples: ['alpha'] })
      .exactOptional(),
    sort_dir: z
      .enum(['asc', 'dsc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    include_score: z.stringbool().exactOptional(),
    cursor: z.string().exactOptional(),
    include_metadata: z.stringbool().exactOptional(),
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
    batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
  }),
})

export const postSearchMetricNamesHandler = defineHandler({
  form: z
    .strictObject({
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'Form field: Series selector argument used to scope metric discovery.',
          examples: [['{job="prometheus"}']],
        })
        .exactOptional(),
      'search[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Form field: One or more search terms matched against metric names (OR logic).',
          examples: [['http_req']],
        })
        .exactOptional(),
      search_expr: z
        .string()
        .meta({
          description:
            'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
          examples: ['http AND NOT bucket'],
        })
        .exactOptional(),
      fuzz_threshold: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          examples: [80],
        })
        .exactOptional(),
      fuzz_alg: z
        .enum(['subsequence', 'jarowinkler'])
        .meta({
          description:
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          examples: ['subsequence'],
        })
        .exactOptional(),
      case_sensitive: z
        .stringbool()
        .meta({ description: 'Form field: Whether matching is case-sensitive.' })
        .exactOptional(),
      sort_by: z
        .enum(['alpha', 'score'])
        .meta({
          description:
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          examples: ['alpha'],
        })
        .exactOptional(),
      sort_dir: z
        .enum(['asc', 'dsc'])
        .meta({
          description:
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          examples: ['asc'],
        })
        .exactOptional(),
      include_score: z
        .stringbool()
        .meta({ description: 'Form field: Include the relevance score in each result record.' })
        .exactOptional(),
      start: z
        .string()
        .meta({
          description: 'Form field: The start time of the query.',
          examples: ['2026-01-02T12:37:00.000Z'],
        })
        .exactOptional(),
      end: z
        .string()
        .meta({
          description: 'Form field: The end time of the query.',
          examples: ['2026-01-02T13:37:00.000Z'],
        })
        .exactOptional(),
      limit: z.coerce
        .bigint()
        .pipe(z.int64().min(1n))
        .default(100n)
        .meta({
          description: 'Form field: The maximum number of results to return.',
          examples: [20],
        })
        .exactOptional(),
      batch_size: z.coerce
        .bigint()
        .pipe(z.int64().min(1n))
        .default(100n)
        .meta({
          description:
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          examples: [20],
        })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        })
        .exactOptional(),
      include_metadata: z
        .stringbool()
        .meta({ description: 'Form field: Include metric metadata in each result.' })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for metric name search.' }),
})

export const getSearchLabelNamesHandler = defineHandler({
  query: z.object({
    'match[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'search[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    search_expr: z.string().exactOptional(),
    fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fuzz_alg: z
      .enum(['subsequence', 'jarowinkler'])
      .meta({ examples: ['subsequence'] })
      .exactOptional(),
    case_sensitive: z.stringbool().exactOptional(),
    sort_by: z
      .enum(['alpha', 'score'])
      .meta({ examples: ['alpha'] })
      .exactOptional(),
    sort_dir: z
      .enum(['asc', 'dsc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    include_score: z.stringbool().exactOptional(),
    cursor: z.string().exactOptional(),
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
    batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
  }),
})

export const postSearchLabelNamesHandler = defineHandler({
  form: z
    .strictObject({
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'Form field: Series selector argument used to scope label discovery.',
          examples: [['{__name__="up"}']],
        })
        .exactOptional(),
      'search[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Form field: One or more search terms matched against label names (OR logic).',
          examples: [['inst']],
        })
        .exactOptional(),
      search_expr: z
        .string()
        .meta({
          description:
            'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
          examples: ['inst OR job'],
        })
        .exactOptional(),
      fuzz_threshold: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          examples: [80],
        })
        .exactOptional(),
      fuzz_alg: z
        .enum(['subsequence', 'jarowinkler'])
        .meta({
          description:
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          examples: ['subsequence'],
        })
        .exactOptional(),
      case_sensitive: z
        .stringbool()
        .meta({ description: 'Form field: Whether matching is case-sensitive.' })
        .exactOptional(),
      sort_by: z
        .enum(['alpha', 'score'])
        .meta({
          description:
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          examples: ['alpha'],
        })
        .exactOptional(),
      sort_dir: z
        .enum(['asc', 'dsc'])
        .meta({
          description:
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          examples: ['asc'],
        })
        .exactOptional(),
      include_score: z
        .stringbool()
        .meta({ description: 'Form field: Include the relevance score in each result record.' })
        .exactOptional(),
      start: z
        .string()
        .meta({
          description: 'Form field: The start time of the query.',
          examples: ['2026-01-02T12:37:00.000Z'],
        })
        .exactOptional(),
      end: z
        .string()
        .meta({
          description: 'Form field: The end time of the query.',
          examples: ['2026-01-02T13:37:00.000Z'],
        })
        .exactOptional(),
      limit: z.coerce
        .bigint()
        .pipe(z.int64().min(1n))
        .default(100n)
        .meta({
          description: 'Form field: The maximum number of results to return.',
          examples: [20],
        })
        .exactOptional(),
      batch_size: z.coerce
        .bigint()
        .pipe(z.int64().min(1n))
        .default(100n)
        .meta({
          description:
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          examples: [20],
        })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for label name search.' }),
})

export const getSearchLabelValuesHandler = defineHandler({
  query: z.object({
    label: z.string().exactOptional(),
    'match[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'search[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    search_expr: z.string().exactOptional(),
    fuzz_threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fuzz_alg: z
      .enum(['subsequence', 'jarowinkler'])
      .meta({ examples: ['subsequence'] })
      .exactOptional(),
    case_sensitive: z.stringbool().exactOptional(),
    sort_by: z
      .enum(['alpha', 'score'])
      .meta({ examples: ['alpha'] })
      .exactOptional(),
    sort_dir: z
      .enum(['asc', 'dsc'])
      .meta({ examples: ['asc'] })
      .exactOptional(),
    include_score: z.stringbool().exactOptional(),
    cursor: z.string().exactOptional(),
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
    batch_size: z.coerce.bigint().pipe(z.int64().min(1n)).default(100n).exactOptional(),
  }),
})

export const postSearchLabelValuesHandler = defineHandler({
  form: z
    .strictObject({
      label: z
        .string()
        .meta({
          description:
            'Form field: Label name whose values should be searched. Required unless cursor is set.',
          examples: ['instance'],
        })
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'Form field: Series selector argument used to scope label value discovery.',
          examples: [['up']],
        })
        .exactOptional(),
      'search[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Form field: One or more search terms matched against label values (OR logic).',
          examples: [['909']],
        })
        .exactOptional(),
      search_expr: z
        .string()
        .meta({
          description:
            'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
          examples: ['909 AND NOT 9091'],
        })
        .exactOptional(),
      fuzz_threshold: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
          examples: [80],
        })
        .exactOptional(),
      fuzz_alg: z
        .enum(['subsequence', 'jarowinkler'])
        .meta({
          description:
            'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
          examples: ['subsequence'],
        })
        .exactOptional(),
      case_sensitive: z
        .stringbool()
        .meta({ description: 'Form field: Whether matching is case-sensitive.' })
        .exactOptional(),
      sort_by: z
        .enum(['alpha', 'score'])
        .meta({
          description:
            'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
          examples: ['alpha'],
        })
        .exactOptional(),
      sort_dir: z
        .enum(['asc', 'dsc'])
        .meta({
          description:
            'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
          examples: ['asc'],
        })
        .exactOptional(),
      include_score: z
        .stringbool()
        .meta({ description: 'Form field: Include the relevance score in each result record.' })
        .exactOptional(),
      start: z
        .string()
        .meta({
          description: 'Form field: The start time of the query.',
          examples: ['2026-01-02T12:37:00.000Z'],
        })
        .exactOptional(),
      end: z
        .string()
        .meta({
          description: 'Form field: The end time of the query.',
          examples: ['2026-01-02T13:37:00.000Z'],
        })
        .exactOptional(),
      limit: z.coerce
        .bigint()
        .pipe(z.int64().min(1n))
        .default(100n)
        .meta({
          description: 'Form field: The maximum number of results to return.',
          examples: [20],
        })
        .exactOptional(),
      batch_size: z.coerce
        .bigint()
        .pipe(z.int64().min(1n))
        .default(100n)
        .meta({
          description:
            'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
          examples: [20],
        })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for label value search.' }),
})

export const getSeriesHandler = defineHandler({
  query: z.object({
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    'match[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: SeriesOutputBodySchema,
})

export const postSeriesHandler = defineHandler({
  form: z
    .strictObject({
      start: z
        .string()
        .meta({
          description: 'Form field: The start time of the query.',
          examples: ['2023-07-21T20:00:00.000Z'],
        })
        .exactOptional(),
      end: z
        .string()
        .meta({
          description: 'Form field: The end time of the query.',
          examples: ['2023-07-21T21:00:00.000Z'],
        })
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description: 'Form field: Series selector argument that selects the series to return.',
          examples: [['{job="prometheus"}']],
        }),
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description: 'Form field: The maximum number of series to return.',
          examples: [100],
        })
        .exactOptional(),
    })
    .meta({ description: 'POST request body for series query.' }),
  response: SeriesOutputBodySchema,
})

export const getMetadataHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit_per_metric: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    metric: z.string().exactOptional(),
  }),
  response: MetadataOutputBodySchema,
})

export const getScrapePoolsHandler = defineHandler({ response: ScrapePoolsOutputBodySchema })

export const getScrapePoolsConfigHandler = defineHandler({
  query: z.object({ scrapePool: z.string() }),
  response: ScrapePoolConfigOutputBodySchema,
})

export const getTargetsHandler = defineHandler({
  query: z.object({ scrapePool: z.string().exactOptional(), state: z.string().exactOptional() }),
  response: TargetsOutputBodySchema,
})

export const getTargetsMetadataHandler = defineHandler({
  query: z.object({
    match_target: z.string().exactOptional(),
    metric: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: TargetMetadataOutputBodySchema,
})

export const getTargetsRelabelStepsHandler = defineHandler({
  query: z.object({ scrapePool: z.string(), labels: z.string() }),
  response: TargetRelabelStepsOutputBodySchema,
})

export const getRulesHandler = defineHandler({
  query: z.object({
    type: z.string().exactOptional(),
    'rule_name[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'rule_group[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'file[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'match[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude_alerts: z.string().exactOptional(),
    group_limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    group_next_token: z.string().exactOptional(),
  }),
  response: RulesOutputBodySchema,
})

export const getAlertsHandler = defineHandler({ response: AlertsOutputBodySchema })

export const getAlertmanagersHandler = defineHandler({ response: AlertmanagersOutputBodySchema })

export const getStatusConfigHandler = defineHandler({ response: StatusConfigOutputBodySchema })

export const getStatusRuntimeinfoHandler = defineHandler({
  response: StatusRuntimeInfoOutputBodySchema,
})

export const getStatusBuildinfoHandler = defineHandler({
  response: StatusBuildInfoOutputBodySchema,
})

export const getStatusFlagsHandler = defineHandler({ response: StatusFlagsOutputBodySchema })

export const getStatusTsdbHandler = defineHandler({
  query: z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: StatusTSDBOutputBodySchema,
})

export const getStatusTsdbBlocksHandler = defineHandler({
  response: StatusTSDBBlocksOutputBodySchema,
})

export const getStatusWalreplayHandler = defineHandler({
  response: StatusWALReplayOutputBodySchema,
})

export const getStatusSelfMetricsHandler = defineHandler({
  query: z.object({ metric_name_pattern: z.string().exactOptional() }),
  response: StatusSelfMetricsOutputBodySchema,
})

export const putAdminTsdbDeleteSeriesHandler = defineHandler({
  query: z.object({
    'match[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
  }),
  response: DeleteSeriesOutputBodySchema,
})

export const postAdminTsdbDeleteSeriesHandler = defineHandler({
  query: z.object({
    'match[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    start: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
    end: z
      .union([
        z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Unix timestamp in seconds.' }),
      ])
      .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
      .exactOptional(),
  }),
  response: DeleteSeriesOutputBodySchema,
})

export const putAdminTsdbCleanTombstonesHandler = defineHandler({
  response: CleanTombstonesOutputBodySchema,
})

export const postAdminTsdbCleanTombstonesHandler = defineHandler({
  response: CleanTombstonesOutputBodySchema,
})

export const putAdminTsdbSnapshotHandler = defineHandler({
  query: z.object({ skip_head: z.string().exactOptional() }),
  response: SnapshotOutputBodySchema,
})

export const postAdminTsdbSnapshotHandler = defineHandler({
  query: z.object({ skip_head: z.string().exactOptional() }),
  response: SnapshotOutputBodySchema,
})

export const postReadHandler = defineHandler({})

export const postWriteHandler = defineHandler({})

export const postOtlpV1MetricsHandler = defineHandler({})

export const getNotificationsHandler = defineHandler({ response: NotificationsOutputBodySchema })

export const getFeaturesHandler = defineHandler({ response: FeaturesOutputBodySchema })
