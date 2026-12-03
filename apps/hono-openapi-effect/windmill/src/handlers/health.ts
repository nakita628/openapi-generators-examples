import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthStatusResponseSchema)),
            },
          },
        },
        '503': {
          description: 'server is unhealthy (database unreachable)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthStatusResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DetailedHealthResponseSchema)),
            },
          },
        },
        '503': {
          description: 'server is unhealthy (database unreachable)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DetailedHealthResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
