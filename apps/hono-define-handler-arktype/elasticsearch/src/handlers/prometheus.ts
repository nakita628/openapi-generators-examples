import { Hono } from 'hono'
import {
  getPrometheusApiV1LabelNameValuesHandler,
  getPrometheusIndexApiV1LabelNameValuesHandler,
  getPrometheusApiV1LabelsHandler,
  postPrometheusApiV1LabelsHandler,
  getPrometheusIndexApiV1LabelsHandler,
  postPrometheusIndexApiV1LabelsHandler,
  getPrometheusApiV1MetadataHandler,
  getPrometheusIndexApiV1MetadataHandler,
  getPrometheusApiV1QueryHandler,
  postPrometheusApiV1QueryHandler,
  getPrometheusIndexApiV1QueryHandler,
  postPrometheusIndexApiV1QueryHandler,
  getPrometheusApiV1QueryExemplarsHandler,
  postPrometheusApiV1QueryExemplarsHandler,
  getPrometheusIndexApiV1QueryExemplarsHandler,
  postPrometheusIndexApiV1QueryExemplarsHandler,
  getPrometheusApiV1QueryRangeHandler,
  postPrometheusApiV1QueryRangeHandler,
  getPrometheusIndexApiV1QueryRangeHandler,
  postPrometheusIndexApiV1QueryRangeHandler,
  postPrometheusApiV1WriteHandler,
  postPrometheusMetricsDatasetApiV1WriteHandler,
  postPrometheusMetricsDatasetNamespaceApiV1WriteHandler,
  getPrometheusApiV1SeriesHandler,
  postPrometheusApiV1SeriesHandler,
  getPrometheusIndexApiV1SeriesHandler,
  postPrometheusIndexApiV1SeriesHandler,
  getPrometheusApiV1StatusBuildinfoHandler,
  getPrometheusIndexApiV1StatusBuildinfoHandler,
} from '../routes'

export const prometheusHandler = new Hono()
  .get(
    '/_prometheus/api/v1/label/:name/values',
    getPrometheusApiV1LabelNameValuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/label/:name/values',
    getPrometheusIndexApiV1LabelNameValuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/api/v1/labels',
    getPrometheusApiV1LabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/api/v1/labels',
    postPrometheusApiV1LabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/labels',
    getPrometheusIndexApiV1LabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/:index/api/v1/labels',
    postPrometheusIndexApiV1LabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/api/v1/metadata',
    getPrometheusApiV1MetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/metadata',
    getPrometheusIndexApiV1MetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/api/v1/query',
    getPrometheusApiV1QueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/api/v1/query',
    postPrometheusApiV1QueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/query',
    getPrometheusIndexApiV1QueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/:index/api/v1/query',
    postPrometheusIndexApiV1QueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/api/v1/query_exemplars',
    getPrometheusApiV1QueryExemplarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/api/v1/query_exemplars',
    postPrometheusApiV1QueryExemplarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/query_exemplars',
    getPrometheusIndexApiV1QueryExemplarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/:index/api/v1/query_exemplars',
    postPrometheusIndexApiV1QueryExemplarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/api/v1/query_range',
    getPrometheusApiV1QueryRangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/api/v1/query_range',
    postPrometheusApiV1QueryRangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/query_range',
    getPrometheusIndexApiV1QueryRangeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/:index/api/v1/query_range',
    postPrometheusIndexApiV1QueryRangeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/api/v1/write',
    postPrometheusApiV1WriteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/metrics/:dataset/api/v1/write',
    postPrometheusMetricsDatasetApiV1WriteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/metrics/:dataset/:namespace/api/v1/write',
    postPrometheusMetricsDatasetNamespaceApiV1WriteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/api/v1/series',
    getPrometheusApiV1SeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/api/v1/series',
    postPrometheusApiV1SeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/series',
    getPrometheusIndexApiV1SeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_prometheus/:index/api/v1/series',
    postPrometheusIndexApiV1SeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/api/v1/status/buildinfo',
    getPrometheusApiV1StatusBuildinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_prometheus/:index/api/v1/status/buildinfo',
    getPrometheusIndexApiV1StatusBuildinfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
