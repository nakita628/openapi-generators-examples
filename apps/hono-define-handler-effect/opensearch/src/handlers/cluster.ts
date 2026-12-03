import { Hono } from 'hono'
import {
  getClusterAllocationExplainHandler,
  postClusterAllocationExplainHandler,
  deleteClusterDecommissionAwarenessHandler,
  getClusterDecommissionAwarenessAwarenessAttributeNameStatusHandler,
  putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValueHandler,
  getClusterHealthHandler,
  getClusterHealthIndexHandler,
  getClusterNodesNodeIdHotThreadsHandler,
  getClusterNodesHotThreadsHandler,
  getClusterPendingTasksHandler,
  postClusterRerouteHandler,
  getClusterRoutingAwarenessAttributeWeightsHandler,
  putClusterRoutingAwarenessAttributeWeightsHandler,
  deleteClusterRoutingAwarenessWeightsHandler,
  getClusterSettingsHandler,
  putClusterSettingsHandler,
  getClusterStateHandler,
  getClusterStateMetricHandler,
  getClusterStateMetricIndexHandler,
  getClusterStatsHandler,
  getClusterStatsMetricIndexMetricNodesNodeIdHandler,
  getClusterStatsMetricNodesNodeIdHandler,
  getClusterStatsNodesNodeIdHandler,
  postClusterVotingConfigExclusionsHandler,
  deleteClusterVotingConfigExclusionsHandler,
  getClusterNodesHotthreadsHandler,
  getClusterNodesNodeIdHotthreadsHandler,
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
  .delete(
    '/_cluster/decommission/awareness',
    deleteClusterDecommissionAwarenessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/decommission/awareness/:awareness_attribute_name/_status',
    getClusterDecommissionAwarenessAwarenessAttributeNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/_cluster/decommission/awareness/:awareness_attribute_name/:awareness_attribute_value',
    putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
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
    '/_cluster/nodes/:node_id/hot_threads',
    getClusterNodesNodeIdHotThreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/nodes/hot_threads',
    getClusterNodesHotThreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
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
    '/_cluster/routing/awareness/:attribute/weights',
    getClusterRoutingAwarenessAttributeWeightsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_cluster/routing/awareness/:attribute/weights',
    putClusterRoutingAwarenessAttributeWeightsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_cluster/routing/awareness/weights',
    deleteClusterRoutingAwarenessWeightsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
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
    '/_cluster/stats/:metric/:index_metric/nodes/:node_id',
    getClusterStatsMetricIndexMetricNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/stats/:metric/nodes/:node_id',
    getClusterStatsMetricNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/stats/nodes/:node_id',
    getClusterStatsNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/_cluster/nodes/hotthreads',
    getClusterNodesHotthreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cluster/nodes/:node_id/hotthreads',
    getClusterNodesNodeIdHotthreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
