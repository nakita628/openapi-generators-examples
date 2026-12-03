import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConnectErrorSchema,
  GoogleV1ProfileSchema,
  QuerierV1AnalyzeQueryRequestSchema,
  QuerierV1AnalyzeQueryResponseSchema,
  QuerierV1DiffRequestSchema,
  QuerierV1DiffResponseSchema,
  QuerierV1ProfileTypesRequestSchema,
  QuerierV1ProfileTypesResponseSchema,
  QuerierV1QueryAnomaliesRequestSchema,
  QuerierV1QueryAnomaliesResponseSchema,
  QuerierV1SelectHeatmapRequestSchema,
  QuerierV1SelectHeatmapResponseSchema,
  QuerierV1SelectMergeProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileResponseSchema,
  QuerierV1SelectMergeStacktracesRequestSchema,
  QuerierV1SelectMergeStacktracesResponseSchema,
  QuerierV1SelectSeriesRequestSchema,
  QuerierV1SelectSeriesResponseSchema,
  QuerierV1SeriesRequestSchema,
  QuerierV1SeriesResponseSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

export const querierV1QuerierServiceHandler = new Hono()
  .post(
    '/querier.v1.QuerierService/AnalyzeQuery',
    describeRoute({
      tags: ['scope/internal', 'querier.v1.QuerierService'],
      summary: 'AnalyzeQuery',
      operationId: 'querier.v1.QuerierService.AnalyzeQuery',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(QuerierV1AnalyzeQueryResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1AnalyzeQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/Diff',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'Diff returns a diff of two profiles',
      description: 'Diff returns a diff of two profiles',
      operationId: 'querier.v1.QuerierService.Diff',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(QuerierV1DiffResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1DiffRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/GetProfileStats',
    describeRoute({
      tags: ['scope/internal', 'querier.v1.QuerierService'],
      summary: 'GetProfileStats returns profile stats for the current tenant.',
      description: 'GetProfileStats returns profile stats for the current tenant.',
      operationId: 'querier.v1.QuerierService.GetProfileStats',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(TypesV1GetProfileStatsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', TypesV1GetProfileStatsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/LabelNames',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'LabelNames returns a list of the existing label names.',
      description: 'LabelNames returns a list of the existing label names.',
      operationId: 'querier.v1.QuerierService.LabelNames',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TypesV1LabelNamesResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', TypesV1LabelNamesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/LabelValues',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'LabelValues returns the existing label values for the provided label names.',
      description: 'LabelValues returns the existing label values for the provided label names.',
      operationId: 'querier.v1.QuerierService.LabelValues',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TypesV1LabelValuesResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', TypesV1LabelValuesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/ProfileTypes',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'ProfileType returns a list of the existing profile types.',
      description: 'ProfileType returns a list of the existing profile types.',
      operationId: 'querier.v1.QuerierService.ProfileTypes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(QuerierV1ProfileTypesResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1ProfileTypesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/QueryAnomalies',
    describeRoute({
      tags: ['scope/internal', 'querier.v1.QuerierService'],
      summary:
        '(Experimental) QueryAnomalies returns stacktrace anomalies and detected  time-series changes for matching profiles, according to anomaly_types.',
      description:
        '(Experimental) QueryAnomalies returns stacktrace anomalies and detected\n time-series changes for matching profiles, according to anomaly_types.',
      operationId: 'querier.v1.QuerierService.QueryAnomalies',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(QuerierV1QueryAnomaliesResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1QueryAnomaliesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectHeatmap',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'SelectHeatmap returns a heatmap visualization for the requested profiles.  Note: This endpoint is only available in the v2 storage layer',
      description:
        'SelectHeatmap returns a heatmap visualization for the requested profiles.\n Note: This endpoint is only available in the v2 storage layer',
      operationId: 'querier.v1.QuerierService.SelectHeatmap',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(QuerierV1SelectHeatmapResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1SelectHeatmapRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeProfile',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'Deprecated: Use SelectMergeStacktraces with PROFILE_FORMAT_PPROF instead.  This RPC will remain supported in querier.v1 for backward compatibility;  future breaking API changes may be introduced in querier.v2.  SelectMergeProfile returns matching profiles aggregated in pprof format. It  will contain all information stored (so including filenames and line  number, if ingested).',
      description:
        'Deprecated: Use SelectMergeStacktraces with PROFILE_FORMAT_PPROF instead.\n This RPC will remain supported in querier.v1 for backward compatibility;\n future breaking API changes may be introduced in querier.v2.\n SelectMergeProfile returns matching profiles aggregated in pprof format. It\n will contain all information stored (so including filenames and line\n number, if ingested).',
      operationId: 'querier.v1.QuerierService.SelectMergeProfile',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GoogleV1ProfileSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1SelectMergeProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeSpanProfile',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'Deprecated: Use SelectMergeStacktraces with span_selector instead.  This RPC will remain supported in querier.v1 for backward compatibility;  future breaking API changes may be introduced in querier.v2.  SelectMergeSpanProfile returns matching profiles aggregated in a flamegraph  format. It will combine samples from within the same callstack, with each  element being grouped by its function name.',
      description:
        'Deprecated: Use SelectMergeStacktraces with span_selector instead.\n This RPC will remain supported in querier.v1 for backward compatibility;\n future breaking API changes may be introduced in querier.v2.\n SelectMergeSpanProfile returns matching profiles aggregated in a flamegraph\n format. It will combine samples from within the same callstack, with each\n element being grouped by its function name.',
      operationId: 'querier.v1.QuerierService.SelectMergeSpanProfile',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(QuerierV1SelectMergeSpanProfileResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1SelectMergeSpanProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeStacktraces',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'SelectMergeStacktraces returns matching profiles aggregated in a flamegraph  format. It will combine samples from within the same callstack, with each  element being grouped by its function name.',
      description:
        'SelectMergeStacktraces returns matching profiles aggregated in a flamegraph\n format. It will combine samples from within the same callstack, with each\n element being grouped by its function name.',
      operationId: 'querier.v1.QuerierService.SelectMergeStacktraces',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(QuerierV1SelectMergeStacktracesResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1SelectMergeStacktracesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectSeries',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'SelectSeries returns a time series for the total sum of the requested  profiles.',
      description:
        'SelectSeries returns a time series for the total sum of the requested\n profiles.',
      operationId: 'querier.v1.QuerierService.SelectSeries',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(QuerierV1SelectSeriesResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1SelectSeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/Series',
    describeRoute({
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'Series returns profiles series matching the request. A series is a unique  label set.',
      description:
        'Series returns profiles series matching the request. A series is a unique\n label set.',
      operationId: 'querier.v1.QuerierService.Series',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(QuerierV1SeriesResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', QuerierV1SeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
