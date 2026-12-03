import { Elysia } from 'elysia'
import {
  RunnableStatsSchema,
  WorkerJobCountsSchema,
  WorkerPingSchema,
} from '../../components/schemas'
import { WorkersModel } from './model'

export const workers = new Elysia()
  .model({
    RunnableStats: RunnableStatsSchema,
    WorkerJobCounts: WorkerJobCountsSchema,
    WorkerPing: WorkerPingSchema,
  })
  .get('/workers/custom_tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkersModel.getCustomTagsQuery,
    response: { 200: WorkersModel.getCustomTagsResponse200 },
    detail: {
      tags: ['worker'],
      summary:
        'get all instance custom tags (tags are used to dispatch jobs to different worker groups)',
      operationId: 'getCustomTags',
    },
  })
  .get('/workers/get_default_tags', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.geDefaultTagsResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'get all instance default tags',
      operationId: 'geDefaultTags',
    },
  })
  .get('/workers/is_default_tags_per_workspace', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.isDefaultTagsPerWorkspaceResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'is default tags per workspace',
      operationId: 'isDefaultTagsPerWorkspace',
    },
  })
  .get('/workers/dev_workspace_isolation', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.getDevWorkspaceIsolationResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'get whether the jobs of dev workspaces and forks run on their own worker groups',
      operationId: 'getDevWorkspaceIsolation',
    },
  })
  .get('/workers/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkersModel.listWorkersQuery,
    response: { 200: WorkersModel.listWorkersResponse200 },
    detail: { tags: ['worker'], summary: 'list workers', operationId: 'listWorkers' },
  })
  .get('/workers/exists_workers_with_tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkersModel.existsWorkersWithTagsQuery,
    response: { 200: WorkersModel.existsWorkersWithTagsResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'exists workers with tags',
      operationId: 'existsWorkersWithTags',
    },
  })
  .get('/workers/queue_metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.getQueueMetricsResponse200 },
    detail: { tags: ['worker'], summary: 'get queue metrics', operationId: 'getQueueMetrics' },
  })
  .get('/workers/runnable_stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkersModel.getRunnableStatsQuery,
    response: { 200: WorkersModel.getRunnableStatsResponse200 },
    detail: {
      tags: ['worker'],
      summary:
        'get resource usage per runnable and worker group over a time window (require devops role)',
      operationId: 'getRunnableStats',
    },
  })
  .get('/workers/queue_metrics_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkersModel.getQueueMetricsSeriesQuery,
    response: { 200: WorkersModel.getQueueMetricsSeriesResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'get the queue metrics of a time window, as a bounded line per tag',
      operationId: 'getQueueMetricsSeries',
    },
  })
  .get('/workers/queue_status', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.getQueueStatusResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'get the live queue status of every tag with jobs waiting or running',
      operationId: 'getQueueStatus',
    },
  })
  .get('/workers/queue_counts', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.getCountsOfJobsWaitingPerTagResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'get counts of jobs waiting for an executor per tag',
      operationId: 'getCountsOfJobsWaitingPerTag',
    },
  })
  .get('/workers/queue_running_counts', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.getCountsOfRunningJobsPerTagResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'get counts of currently running jobs per tag',
      operationId: 'getCountsOfRunningJobsPerTag',
    },
  })
  .get('/workers/workspace_fairness_events', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkersModel.getWorkspaceFairnessEventsResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'list last 100 workspace-fairness cap/uncap events (cloud-only)',
      operationId: 'getWorkspaceFairnessEvents',
    },
  })
