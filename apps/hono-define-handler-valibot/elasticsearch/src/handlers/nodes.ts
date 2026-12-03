import { Hono } from 'hono'
import {
  deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersionHandler,
  getNodesNodeIdRepositoriesMeteringHandler,
  getNodesHotThreadsHandler,
  getNodesNodeIdHotThreadsHandler,
  getNodesHandler,
  getNodesNodeIdHandler,
  getNodesMetricHandler,
  getNodesNodeIdMetricHandler,
  postNodesReloadSecureSettingsHandler,
  postNodesNodeIdReloadSecureSettingsHandler,
  getNodesStatsHandler,
  getNodesNodeIdStatsHandler,
  getNodesStatsMetricHandler,
  getNodesNodeIdStatsMetricHandler,
  getNodesStatsMetricIndexMetricHandler,
  getNodesNodeIdStatsMetricIndexMetricHandler,
  getNodesUsageHandler,
  getNodesNodeIdUsageHandler,
  getNodesUsageMetricHandler,
  getNodesNodeIdUsageMetricHandler,
} from '../routes'

export const nodesHandler = new Hono()
  .delete(
    '/_nodes/:node_id/_repositories_metering/:max_archive_version',
    deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/_repositories_metering',
    getNodesNodeIdRepositoriesMeteringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/hot_threads',
    getNodesHotThreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/hot_threads',
    getNodesNodeIdHotThreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes',
    getNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id',
    getNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:metric',
    getNodesMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/:metric',
    getNodesNodeIdMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_nodes/reload_secure_settings',
    postNodesReloadSecureSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_nodes/:node_id/reload_secure_settings',
    postNodesNodeIdReloadSecureSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/stats',
    getNodesStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/stats',
    getNodesNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/stats/:metric',
    getNodesStatsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/stats/:metric',
    getNodesNodeIdStatsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/stats/:metric/:index_metric',
    getNodesStatsMetricIndexMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/stats/:metric/:index_metric',
    getNodesNodeIdStatsMetricIndexMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/usage',
    getNodesUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/usage',
    getNodesNodeIdUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/usage/:metric',
    getNodesUsageMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/usage/:metric',
    getNodesNodeIdUsageMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
