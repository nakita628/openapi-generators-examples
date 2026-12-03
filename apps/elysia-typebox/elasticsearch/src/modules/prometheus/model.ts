import { t, type UnwrapSchema } from 'elysia'
import {
  PrometheusTypesQueryResultSchema,
  PrometheusMetadataMetricMetadataSchema,
  PrometheusQueryExemplarsExemplarSeriesSchema,
  PrometheusStatusBuildinfoBuildInfoSchema,
} from '../../components/schemas'

export const PrometheusModel = {
  prometheusLabelValuesParams: t.Object({ name: t.String() }),
  prometheusLabelValuesQuery: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusLabelValuesResponse200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.String(), { description: 'The sorted label values.' }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusLabelValues1Params: t.Object({ index: t.String(), name: t.String() }),
  prometheusLabelValues1Query: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusLabelValues1Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.String(), { description: 'The sorted label values.' }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusLabelsQuery: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusLabelsResponse200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.String(), { description: 'The sorted label names.' }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusLabels1Query: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusLabels1Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.String(), { description: 'The sorted label names.' }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusLabels2Params: t.Object({ index: t.String() }),
  prometheusLabels2Query: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusLabels2Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.String(), { description: 'The sorted label names.' }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusLabels3Params: t.Object({ index: t.String() }),
  prometheusLabels3Query: t.Object({
    'match[]': t.Optional(t.Array(t.String())),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusLabels3Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.String(), { description: 'The sorted label names.' }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusMetadataQuery: t.Object({
    metric: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
    limit_per_metric: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusMetadataResponse200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Record(t.String(), t.Array(PrometheusMetadataMetricMetadataSchema), {
      description: 'The metadata entries, keyed by metric name.',
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusMetadata1Params: t.Object({ index: t.String() }),
  prometheusMetadata1Query: t.Object({
    metric: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
    limit_per_metric: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusMetadata1Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Record(t.String(), t.Array(PrometheusMetadataMetricMetadataSchema), {
      description: 'The metadata entries, keyed by metric name.',
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQueryQuery: t.Object({
    query: t.String(),
    time: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryResponse200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQuery1Query: t.Object({
    query: t.String(),
    time: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQuery1Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQuery2Params: t.Object({ index: t.String() }),
  prometheusQuery2Query: t.Object({
    query: t.String(),
    time: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQuery2Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQuery3Params: t.Object({ index: t.String() }),
  prometheusQuery3Query: t.Object({
    query: t.String(),
    time: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQuery3Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQueryExemplarsQuery: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryExemplarsResponse200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(PrometheusQueryExemplarsExemplarSeriesSchema, {
      description: 'The exemplars, grouped by series.',
    }),
  }),
  prometheusQueryExemplars1Query: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryExemplars1Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(PrometheusQueryExemplarsExemplarSeriesSchema, {
      description: 'The exemplars, grouped by series.',
    }),
  }),
  prometheusQueryExemplars2Params: t.Object({ index: t.String() }),
  prometheusQueryExemplars2Query: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryExemplars2Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(PrometheusQueryExemplarsExemplarSeriesSchema, {
      description: 'The exemplars, grouped by series.',
    }),
  }),
  prometheusQueryExemplars3Params: t.Object({ index: t.String() }),
  prometheusQueryExemplars3Query: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryExemplars3Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(PrometheusQueryExemplarsExemplarSeriesSchema, {
      description: 'The exemplars, grouped by series.',
    }),
  }),
  prometheusQueryRangeQuery: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    step: t.String(),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryRangeResponse200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQueryRange1Query: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    step: t.String(),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryRange1Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQueryRange2Params: t.Object({ index: t.String() }),
  prometheusQueryRange2Query: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    step: t.String(),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryRange2Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusQueryRange3Params: t.Object({ index: t.String() }),
  prometheusQueryRange3Query: t.Object({
    query: t.String(),
    start: t.String(),
    end: t.String(),
    step: t.String(),
    limit: t.Optional(t.Number({ default: 0 })),
    timeout: t.Optional(t.String({ default: '2m' })),
  }),
  prometheusQueryRange3Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: PrometheusTypesQueryResultSchema,
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusRemoteWrite1Params: t.Object({ dataset: t.String({ default: 'generic' }) }),
  prometheusRemoteWrite2Params: t.Object({
    dataset: t.String({ default: 'generic' }),
    namespace: t.String({ default: 'default' }),
  }),
  prometheusSeriesQuery: t.Object({
    'match[]': t.Array(t.String()),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusSeriesResponse200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.Record(t.String(), t.String()), {
      description: 'The label sets of the matching series.',
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusSeries1Query: t.Object({
    'match[]': t.Array(t.String()),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusSeries1Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.Record(t.String(), t.String()), {
      description: 'The label sets of the matching series.',
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusSeries2Params: t.Object({ index: t.String() }),
  prometheusSeries2Query: t.Object({
    'match[]': t.Array(t.String()),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusSeries2Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.Record(t.String(), t.String()), {
      description: 'The label sets of the matching series.',
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusSeries3Params: t.Object({ index: t.String() }),
  prometheusSeries3Query: t.Object({
    'match[]': t.Array(t.String()),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 0 })),
  }),
  prometheusSeries3Response200: t.Object({
    status: t.String({ description: 'The status of the request: `success`.' }),
    data: t.Array(t.Record(t.String(), t.String()), {
      description: 'The label sets of the matching series.',
    }),
    warnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Warnings, such as a notice that the results were truncated because of `limit`.',
      }),
    ),
  }),
  prometheusStatusBuildinfoResponse200: t.Object({
    status: t.String({ description: 'The status of the request. It is always `success`.' }),
    data: PrometheusStatusBuildinfoBuildInfoSchema,
  }),
  prometheusStatusBuildinfo1Params: t.Object({ index: t.String() }),
  prometheusStatusBuildinfo1Response200: t.Object({
    status: t.String({ description: 'The status of the request. It is always `success`.' }),
    data: PrometheusStatusBuildinfoBuildInfoSchema,
  }),
} as const

export type PrometheusModel = {
  [k in keyof typeof PrometheusModel]: UnwrapSchema<(typeof PrometheusModel)[k]>
}
