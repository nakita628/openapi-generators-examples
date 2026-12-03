import { Hono } from 'hono'
import {
  getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameLocationLocationPrometheusApiV1LabelLabelValuesHandler,
  postV1NameLocationLocationPrometheusApiV1LabelsHandler,
  getV1NameLocationLocationPrometheusApiV1MetadataHandler,
  postV1NameLocationLocationPrometheusApiV1QueryHandler,
  postV1NameLocationLocationPrometheusApiV1QueryExemplarsHandler,
  postV1NameLocationLocationPrometheusApiV1QueryRangeHandler,
  postV1NameLocationLocationPrometheusApiV1SeriesHandler,
  getV1ParentDashboardsHandler,
  postV1ParentDashboardsHandler,
  postV1ParentProjectsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/locations/global/metricsScopes:listMetricsScopesByMonitoredProject',
    getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/location/:location/prometheus/api/v1/label/:label/values',
    getV1NameLocationLocationPrometheusApiV1LabelLabelValuesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/labels',
    postV1NameLocationLocationPrometheusApiV1LabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/location/:location/prometheus/api/v1/metadata',
    getV1NameLocationLocationPrometheusApiV1MetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/query',
    postV1NameLocationLocationPrometheusApiV1QueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/query_exemplars',
    postV1NameLocationLocationPrometheusApiV1QueryExemplarsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/query_range',
    postV1NameLocationLocationPrometheusApiV1QueryRangeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/series',
    postV1NameLocationLocationPrometheusApiV1SeriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/dashboards',
    getV1ParentDashboardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/dashboards',
    postV1ParentDashboardsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/projects',
    postV1ParentProjectsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
