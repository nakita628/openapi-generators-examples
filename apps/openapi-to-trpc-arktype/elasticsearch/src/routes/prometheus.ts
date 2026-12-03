import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PrometheusMetadataMetricMetadataSchema,
  PrometheusQueryExemplarsExemplarSeriesSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
  PrometheusStatusBuildinfoBuildInfoSchema,
  PrometheusTypesQueryResultSchema,
  TypesIndexNameSchema,
} from '../components'

const t = initTRPC.create()

export const prometheusRouter = t.router({
  getPrometheusApiV1LabelNameValues: t.procedure
    .input(
      type({
        name: 'string',
        'match[]?': 'string[]',
        'start?': 'string',
        'end?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type('string[]').describe('The sorted label values.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1LabelNameValues: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        name: 'string',
        'match[]?': 'string[]',
        'start?': 'string',
        'end?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type('string[]').describe('The sorted label values.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Labels: t.procedure
    .input(
      type({ 'match[]?': 'string[]', 'start?': 'string', 'end?': 'string', 'limit?': 'number' }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type('string[]').describe('The sorted label names.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Labels: t.procedure
    .input(
      type({ 'match[]?': 'string[]', 'start?': 'string', 'end?': 'string', 'limit?': 'number' }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type('string[]').describe('The sorted label names.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Labels: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'match[]?': 'string[]',
        'start?': 'string',
        'end?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type('string[]').describe('The sorted label names.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Labels: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'match[]?': 'string[]',
        'start?': 'string',
        'end?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type('string[]').describe('The sorted label names.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Metadata: t.procedure
    .input(type({ 'metric?': 'string', 'limit?': 'number', 'limit_per_metric?': 'number' }))
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type({ '[string]': type(PrometheusMetadataMetricMetadataSchema).array() }).describe(
          'The metadata entries, keyed by metric name.',
        ),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Metadata: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'metric?': 'string',
        'limit?': 'number',
        'limit_per_metric?': 'number',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type({ '[string]': type(PrometheusMetadataMetricMetadataSchema).array() }).describe(
          'The metadata entries, keyed by metric name.',
        ),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Query: t.procedure
    .input(type({ query: 'string', 'time?': 'string', 'limit?': 'number', 'timeout?': 'string' }))
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Query: t.procedure
    .input(type({ query: 'string', 'time?': 'string', 'limit?': 'number', 'timeout?': 'string' }))
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Query: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        query: 'string',
        'time?': 'string',
        'limit?': 'number',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Query: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        query: 'string',
        'time?': 'string',
        'limit?': 'number',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryExemplars: t.procedure
    .input(type({ query: 'string', start: 'string', end: 'string', 'timeout?': 'string' }))
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(PrometheusQueryExemplarsExemplarSeriesSchema)
          .array()
          .describe('The exemplars, grouped by series.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryExemplars: t.procedure
    .input(type({ query: 'string', start: 'string', end: 'string', 'timeout?': 'string' }))
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(PrometheusQueryExemplarsExemplarSeriesSchema)
          .array()
          .describe('The exemplars, grouped by series.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        query: 'string',
        start: 'string',
        end: 'string',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(PrometheusQueryExemplarsExemplarSeriesSchema)
          .array()
          .describe('The exemplars, grouped by series.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryExemplars: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        query: 'string',
        start: 'string',
        end: 'string',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(PrometheusQueryExemplarsExemplarSeriesSchema)
          .array()
          .describe('The exemplars, grouped by series.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1QueryRange: t.procedure
    .input(
      type({
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': 'number',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1QueryRange: t.procedure
    .input(
      type({
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': 'number',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': 'number',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1QueryRange: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': 'number',
        'timeout?': 'string',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: PrometheusTypesQueryResultSchema,
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Write: t.procedure
    .input(PrometheusRemoteWritePrometheusWriteMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusMetricsDatasetApiV1Write: t.procedure
    .input(type({ dataset: 'string', body: PrometheusRemoteWritePrometheusWriteMessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusMetricsDatasetNamespaceApiV1Write: t.procedure
    .input(
      type({
        dataset: 'string',
        namespace: 'string',
        body: PrometheusRemoteWritePrometheusWriteMessageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1Series: t.procedure
    .input(
      type({ 'match[]': 'string[]', 'start?': 'string', 'end?': 'string', 'limit?': 'number' }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(type({ '[string]': 'string' }))
          .array()
          .describe('The label sets of the matching series.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusApiV1Series: t.procedure
    .input(
      type({ 'match[]': 'string[]', 'start?': 'string', 'end?': 'string', 'limit?': 'number' }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(type({ '[string]': 'string' }))
          .array()
          .describe('The label sets of the matching series.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1Series: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'match[]': 'string[]',
        'start?': 'string',
        'end?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(type({ '[string]': 'string' }))
          .array()
          .describe('The label sets of the matching series.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrometheusIndexApiV1Series: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'match[]': 'string[]',
        'start?': 'string',
        'end?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
        status: type('string').describe('The status of the request: `success`.'),
        data: type(type({ '[string]': 'string' }))
          .array()
          .describe('The label sets of the matching series.'),
        'warnings?': type('string[]').describe(
          'Warnings, such as a notice that the results were truncated because of `limit`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusApiV1StatusBuildinfo: t.procedure
    .output(
      type({
        status: type('string').describe('The status of the request. It is always `success`.'),
        data: PrometheusStatusBuildinfoBuildInfoSchema.describe(
          'The Elasticsearch build information.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrometheusIndexApiV1StatusBuildinfo: t.procedure
    .input(type({ index: TypesIndexNameSchema }))
    .output(
      type({
        status: type('string').describe('The status of the request. It is always `success`.'),
        data: PrometheusStatusBuildinfoBuildInfoSchema.describe(
          'The Elasticsearch build information.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
