import { Hono } from 'hono'
import {
  getNodesHandler,
  getNodesNodeIdOrMetricHandler,
  getNodesNodeIdMetricHandler,
  getNodesNodeIdHotThreadsHandler,
  postNodesNodeIdReloadSecureSettingsHandler,
  getNodesNodeIdStatsHandler,
  getNodesNodeIdStatsMetricHandler,
  getNodesNodeIdStatsMetricIndexMetricHandler,
  getNodesNodeIdUsageHandler,
  getNodesNodeIdUsageMetricHandler,
  getNodesHotThreadsHandler,
  postNodesReloadSecureSettingsHandler,
  getNodesStatsHandler,
  getNodesStatsMetricHandler,
  getNodesStatsMetricIndexMetricHandler,
  getNodesUsageHandler,
  getNodesUsageMetricHandler,
  getNodesNodeIdHotthreadsHandler,
  getNodesHotthreadsHandler,
} from '../routes'

export const nodesHandler = new Hono()
  .get(
    '/_nodes',
    getNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id_or_metric',
    getNodesNodeIdOrMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/:metric',
    getNodesNodeIdMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/hot_threads',
    getNodesNodeIdHotThreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_nodes/:node_id/reload_secure_settings',
    postNodesNodeIdReloadSecureSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/stats',
    getNodesNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/stats/:metric',
    getNodesNodeIdStatsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/stats/:metric/:index_metric',
    getNodesNodeIdStatsMetricIndexMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/usage',
    getNodesNodeIdUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/usage/:metric',
    getNodesNodeIdUsageMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/hot_threads',
    getNodesHotThreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_nodes/reload_secure_settings',
    postNodesReloadSecureSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/stats',
    getNodesStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/stats/:metric',
    getNodesStatsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/stats/:metric/:index_metric',
    getNodesStatsMetricIndexMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/usage',
    getNodesUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/usage/:metric',
    getNodesUsageMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/:node_id/hotthreads',
    getNodesNodeIdHotthreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_nodes/hotthreads',
    getNodesHotthreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
