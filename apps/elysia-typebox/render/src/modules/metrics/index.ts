import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/metrics/cpu', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getCpuQuery,
    response: { 200: MetricsModel.getCpuResponse200, 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get CPU usage',
      description: 'Get CPU usage for one or more resources.\n',
      operationId: 'get-cpu',
    },
  })
  .get('/metrics/cpu-limit', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getCpuLimitQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get CPU limit',
      description: 'Get the CPU limit for one or more resources.\n',
      operationId: 'get-cpu-limit',
    },
  })
  .get('/metrics/cpu-target', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getCpuTargetQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get CPU target',
      description: 'Get CPU target for one or more resources.\n',
      operationId: 'get-cpu-target',
    },
  })
  .get('/metrics/memory', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMemoryQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get memory usage',
      description: 'Get memory usage for one or more resources.\n',
      operationId: 'get-memory',
    },
  })
  .get('/metrics/memory-limit', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMemoryLimitQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get memory limit',
      description: 'Get the memory limit for one or more resources.\n',
      operationId: 'get-memory-limit',
    },
  })
  .get('/metrics/memory-target', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMemoryTargetQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get memory target',
      description: 'Get memory target for one or more resources.\n',
      operationId: 'get-memory-target',
    },
  })
  .get('/metrics/http-requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getHttpRequestsQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get HTTP request count',
      description: 'Get the HTTP request count for one or more resources.\n',
      operationId: 'get-http-requests',
    },
  })
  .get('/metrics/http-latency', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getHttpLatencyQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get HTTP latency',
      description: 'Get HTTP latency metrics for one or more resources.\n',
      operationId: 'get-http-latency',
    },
  })
  .get('/metrics/bandwidth', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getBandwidthQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get bandwidth usage',
      description: 'Get bandwidth usage for one or more resources.\n',
      operationId: 'get-bandwidth',
    },
  })
  .get('/metrics/bandwidth-sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getBandwidthSourcesQuery,
    response: {
      200: MetricsModel.getBandwidthSourcesResponse200,
      400: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get bandwidth usage breakdown by traffic source',
      description:
        'Get bandwidth usage for one or more resources broken down by traffic source (HTTP, WebSocket, NAT, PrivateLink).\n\nReturns hourly data points with traffic source breakdown. Traffic source data is available from March 9, 2025 onwards.\nQueries for earlier dates will return a 400 Bad Request error.\n',
      operationId: 'get-bandwidth-sources',
    },
  })
  .get('/metrics/disk-usage', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getDiskUsageQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get disk usage',
      description: 'Get persistent disk usage for one or more resources.\n',
      operationId: 'get-disk-usage',
    },
  })
  .get('/metrics/disk-capacity', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getDiskCapacityQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get disk capacity',
      description: 'Get persistent disk capacity for one or more resources.\n',
      operationId: 'get-disk-capacity',
    },
  })
  .get('/metrics/instance-count', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getInstanceCountQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get instance count',
      description: 'Get the instance count for one or more resources.\n',
      operationId: 'get-instance-count',
    },
  })
  .get('/metrics/active-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getActiveConnectionsQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get active connection count',
      description:
        'Get the number of active connections for one or more Postgres databases or Redis instances.\n',
      operationId: 'get-active-connections',
    },
  })
  .get('/metrics/replication-lag', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getReplicationLagQuery,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get replica lag',
      description: 'Get seconds of replica lag of a Postgres replica.\n',
      operationId: 'get-replication-lag',
    },
  })
  .get('/metrics/filters/application', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.listApplicationFilterValuesQuery,
    response: {
      200: MetricsModel.listApplicationFilterValuesResponse200,
      400: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'List queryable instance values',
      description: 'List instance values to filter by for one or more resources.\n',
      operationId: 'list-application-filter-values',
    },
  })
  .get('/metrics/filters/http', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.listHttpFilterValuesQuery,
    response: {
      200: MetricsModel.listHttpFilterValuesResponse200,
      400: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'List queryable status codes and host values',
      description: 'List status codes and host values to filter by for one or more resources.\n',
      operationId: 'list-http-filter-values',
    },
  })
  .get('/metrics/filters/path', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.listPathFilterValuesQuery,
    response: {
      200: MetricsModel.listPathFilterValuesResponse200,
      400: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'List queryable paths',
      description:
        'The path suggestions are based on the most recent 5000 log lines as filtered by the provided filters',
      operationId: 'list-path-filter-values',
    },
  })
  .get('/metrics/task-runs-queued', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getTaskRunsQueuedQuery,
    response: { 200: t.Void(), 400: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get task runs queued count',
      description: 'Get the total number of task runs queued for one or more tasks.\n',
      operationId: 'get-task-runs-queued',
    },
  })
  .get('/metrics/task-runs-completed', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getTaskRunsCompletedQuery,
    response: { 200: t.Void(), 400: 'Error', 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get task runs completed count',
      description:
        'Get the total number of task runs completed for one or more tasks. Optionally filter by state (succeeded/failed) or aggregate by state.\n',
      operationId: 'get-task-runs-completed',
    },
  })
