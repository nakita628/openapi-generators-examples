import { Hono } from 'hono'
import {
  postV2EntriesCopyHandler,
  postV2EntriesListHandler,
  postV2EntriesTailHandler,
  postV2EntriesWriteHandler,
  getV2MonitoredResourceDescriptorsHandler,
  deleteV2LogNameHandler,
  getV2MetricNameHandler,
  putV2MetricNameHandler,
  deleteV2MetricNameHandler,
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameCmekSettingsHandler,
  patchV2NameCmekSettingsHandler,
  getV2NameLocationsHandler,
  getV2NameOperationsHandler,
  getV2NameSettingsHandler,
  patchV2NameSettingsHandler,
  postV2NameCancelHandler,
  postV2NameUndeleteHandler,
  postV2NameUpdateAsyncHandler,
  getV2ParentBucketsHandler,
  postV2ParentBucketsHandler,
  postV2ParentBucketsCreateAsyncHandler,
  getV2ParentExclusionsHandler,
  postV2ParentExclusionsHandler,
  getV2ParentLinksHandler,
  postV2ParentLinksHandler,
  getV2ParentLogsHandler,
  getV2ParentMetricsHandler,
  postV2ParentMetricsHandler,
  getV2ParentRecentQueriesHandler,
  getV2ParentSavedQueriesHandler,
  postV2ParentSavedQueriesHandler,
  getV2ParentSinksHandler,
  postV2ParentSinksHandler,
  getV2ParentViewsHandler,
  postV2ParentViewsHandler,
  getV2SinkNameHandler,
  putV2SinkNameHandler,
  deleteV2SinkNameHandler,
  patchV2SinkNameHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/entries:copy',
    postV2EntriesCopyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/entries:list',
    postV2EntriesListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/entries:tail',
    postV2EntriesTailHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/entries:write',
    postV2EntriesWriteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/monitoredResourceDescriptors',
    getV2MonitoredResourceDescriptorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:logName',
    deleteV2LogNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:metricName',
    getV2MetricNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/:metricName',
    putV2MetricNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:metricName',
    deleteV2MetricNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/cmekSettings',
    getV2NameCmekSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name/cmekSettings',
    patchV2NameCmekSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/locations',
    getV2NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/operations',
    getV2NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/settings',
    getV2NameSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name/settings',
    patchV2NameSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:cancel',
    postV2NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:undelete',
    postV2NameUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:updateAsync',
    postV2NameUpdateAsyncHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/buckets',
    getV2ParentBucketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/buckets',
    postV2ParentBucketsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/buckets:createAsync',
    postV2ParentBucketsCreateAsyncHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/exclusions',
    getV2ParentExclusionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/exclusions',
    postV2ParentExclusionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/links',
    getV2ParentLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/links',
    postV2ParentLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/logs',
    getV2ParentLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/metrics',
    getV2ParentMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/metrics',
    postV2ParentMetricsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/recentQueries',
    getV2ParentRecentQueriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/savedQueries',
    getV2ParentSavedQueriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/savedQueries',
    postV2ParentSavedQueriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/sinks',
    getV2ParentSinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/sinks',
    postV2ParentSinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/views',
    getV2ParentViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/views',
    postV2ParentViewsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:sinkName',
    getV2SinkNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/:sinkName',
    putV2SinkNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:sinkName',
    deleteV2SinkNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:sinkName',
    patchV2SinkNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
