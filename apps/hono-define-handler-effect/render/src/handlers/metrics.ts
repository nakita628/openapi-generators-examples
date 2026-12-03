import { Hono } from 'hono'
import {
  getMetricsCpuHandler,
  getMetricsCpuLimitHandler,
  getMetricsCpuTargetHandler,
  getMetricsMemoryHandler,
  getMetricsMemoryLimitHandler,
  getMetricsMemoryTargetHandler,
  getMetricsHttpRequestsHandler,
  getMetricsHttpLatencyHandler,
  getMetricsBandwidthHandler,
  getMetricsBandwidthSourcesHandler,
  getMetricsDiskUsageHandler,
  getMetricsDiskCapacityHandler,
  getMetricsInstanceCountHandler,
  getMetricsActiveConnectionsHandler,
  getMetricsReplicationLagHandler,
  getMetricsFiltersApplicationHandler,
  getMetricsFiltersHttpHandler,
  getMetricsFiltersPathHandler,
  getMetricsTaskRunsQueuedHandler,
  getMetricsTaskRunsCompletedHandler,
} from '../routes'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cpu',
    getMetricsCpuHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/cpu-limit',
    getMetricsCpuLimitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/cpu-target',
    getMetricsCpuTargetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/memory',
    getMetricsMemoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/memory-limit',
    getMetricsMemoryLimitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/memory-target',
    getMetricsMemoryTargetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/http-requests',
    getMetricsHttpRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/http-latency',
    getMetricsHttpLatencyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/bandwidth',
    getMetricsBandwidthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/bandwidth-sources',
    getMetricsBandwidthSourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/disk-usage',
    getMetricsDiskUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/disk-capacity',
    getMetricsDiskCapacityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/instance-count',
    getMetricsInstanceCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/active-connections',
    getMetricsActiveConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/replication-lag',
    getMetricsReplicationLagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/filters/application',
    getMetricsFiltersApplicationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/filters/http',
    getMetricsFiltersHttpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/filters/path',
    getMetricsFiltersPathHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/task-runs-queued',
    getMetricsTaskRunsQueuedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/task-runs-completed',
    getMetricsTaskRunsCompletedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
