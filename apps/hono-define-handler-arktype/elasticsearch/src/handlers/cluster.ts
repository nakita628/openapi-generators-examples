import { Hono } from 'hono'
import {
  getClusterAllocationExplainHandler,
  postClusterAllocationExplainHandler,
  postClusterVotingConfigExclusionsHandler,
  deleteClusterVotingConfigExclusionsHandler,
  getClusterSettingsHandler,
  putClusterSettingsHandler,
  getClusterHealthHandler,
  getClusterHealthIndexHandler,
  getClusterPendingTasksHandler,
  postClusterRerouteHandler,
  getClusterStateHandler,
  getClusterStateMetricHandler,
  getClusterStateMetricIndexHandler,
  getClusterStatsHandler,
  getClusterStatsNodesNodeIdHandler,
} from '../routes'

export const clusterHandler = new Hono()
  .get(
    '/_cluster/allocation/explain',
    getClusterAllocationExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_cluster/allocation/explain',
    postClusterAllocationExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_cluster/voting_config_exclusions',
    postClusterVotingConfigExclusionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_cluster/voting_config_exclusions',
    deleteClusterVotingConfigExclusionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/settings',
    getClusterSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_cluster/settings',
    putClusterSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/health',
    getClusterHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/health/:index',
    getClusterHealthIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/pending_tasks',
    getClusterPendingTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_cluster/reroute',
    postClusterRerouteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/state',
    getClusterStateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/state/:metric',
    getClusterStateMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/state/:metric/:index',
    getClusterStateMetricIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/stats',
    getClusterStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/stats/nodes/:node_id',
    getClusterStatsNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
