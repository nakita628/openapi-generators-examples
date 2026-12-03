import { Hono } from 'hono'
import {
  getWorkersCustomTagsHandler,
  getWorkersGetDefaultTagsHandler,
  getWorkersIsDefaultTagsPerWorkspaceHandler,
  getWorkersDevWorkspaceIsolationHandler,
  getWorkersListHandler,
  getWorkersExistsWorkersWithTagsHandler,
  getWorkersQueueMetricsHandler,
  getWorkersRunnableStatsHandler,
  getWorkersQueueMetricsSeriesHandler,
  getWorkersQueueStatusHandler,
  getWorkersQueueCountsHandler,
  getWorkersQueueRunningCountsHandler,
  getWorkersWorkspaceFairnessEventsHandler,
} from '../routes'

export const workersHandler = new Hono()
  .get(
    '/workers/custom_tags',
    getWorkersCustomTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/get_default_tags',
    getWorkersGetDefaultTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/is_default_tags_per_workspace',
    getWorkersIsDefaultTagsPerWorkspaceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/dev_workspace_isolation',
    getWorkersDevWorkspaceIsolationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/list',
    getWorkersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/exists_workers_with_tags',
    getWorkersExistsWorkersWithTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/queue_metrics',
    getWorkersQueueMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/runnable_stats',
    getWorkersRunnableStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/queue_metrics_series',
    getWorkersQueueMetricsSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/queue_status',
    getWorkersQueueStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/queue_counts',
    getWorkersQueueCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/queue_running_counts',
    getWorkersQueueRunningCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workers/workspace_fairness_events',
    getWorkersWorkspaceFairnessEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
