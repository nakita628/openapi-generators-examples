import { Elysia } from 'elysia'
import {
  DatabaseHealthSchema,
  DetailedHealthResponseSchema,
  HealthChecksSchema,
  HealthStatusResponseSchema,
  PoolStatsSchema,
  QueueHealthSchema,
  ReadinessHealthSchema,
  WorkersHealthSchema,
} from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({
    DatabaseHealth: DatabaseHealthSchema,
    DetailedHealthResponse: DetailedHealthResponseSchema,
    HealthChecks: HealthChecksSchema,
    HealthStatusResponse: HealthStatusResponseSchema,
    PoolStats: PoolStatsSchema,
    QueueHealth: QueueHealthSchema,
    ReadinessHealth: ReadinessHealthSchema,
    WorkersHealth: WorkersHealthSchema,
  })
  .get('/health/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.getHealthStatusQuery,
    response: { 200: 'HealthStatusResponse', 503: 'HealthStatusResponse' },
    detail: {
      tags: ['health'],
      summary: 'health status',
      description:
        'Health status endpoint. Returns cached health status (database connectivity, worker count).\nCache TTL is fixed at 5 seconds. Use force=true query parameter to bypass cache.\nNote: This endpoint is intentionally different from Kubernetes probes to avoid confusion.\nFor k8s liveness/readiness probes, use /version endpoint.\n',
      operationId: 'getHealthStatus',
    },
  })
  .get('/health/detailed', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DetailedHealthResponse', 503: 'DetailedHealthResponse' },
    detail: {
      tags: ['health'],
      summary: 'detailed health status',
      description:
        'Returns detailed health information including database pool stats, worker details, and queue status.\nRequires authentication. Use for monitoring dashboards and debugging.\nThis endpoint always returns fresh data (no caching).\n',
      operationId: 'getHealthDetailed',
    },
  })
