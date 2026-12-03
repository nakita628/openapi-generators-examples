import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HealthStatusResponseSchema, DetailedHealthResponseSchema } from '../components'

export const healthHandler = new Hono()
  .get(
    '/health/status',
    describeRoute({
      summary: 'health status',
      description:
        'Health status endpoint. Returns cached health status (database connectivity, worker count).\nCache TTL is fixed at 5 seconds. Use force=true query parameter to bypass cache.\nNote: This endpoint is intentionally different from Kubernetes probes to avoid confusion.\nFor k8s liveness/readiness probes, use /version endpoint.\n',
      operationId: 'getHealthStatus',
      tags: ['health'],
      security: [],
      responses: {
        '200': {
          description: 'server is healthy or degraded',
          content: { 'application/json': { schema: resolver(HealthStatusResponseSchema) } },
        },
        '503': {
          description: 'server is unhealthy (database unreachable)',
          content: { 'application/json': { schema: resolver(HealthStatusResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/detailed',
    describeRoute({
      summary: 'detailed health status',
      description:
        'Returns detailed health information including database pool stats, worker details, and queue status.\nRequires authentication. Use for monitoring dashboards and debugging.\nThis endpoint always returns fresh data (no caching).\n',
      operationId: 'getHealthDetailed',
      tags: ['health'],
      responses: {
        '200': {
          description: 'server is healthy or degraded',
          content: { 'application/json': { schema: resolver(DetailedHealthResponseSchema) } },
        },
        '503': {
          description: 'server is unhealthy (database unreachable)',
          content: { 'application/json': { schema: resolver(DetailedHealthResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
