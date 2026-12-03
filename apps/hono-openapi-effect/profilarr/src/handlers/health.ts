import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'getHealth',
    summary: 'Health Check',
    description:
      'Public endpoint, no authentication required. Use this for uptime monitors\nand load balancers. Returns 200 for healthy or degraded, 503 for unhealthy.\n',
    tags: ['System'],
    security: [],
    responses: {
      '200': {
        description: 'System is healthy or degraded (status field indicates which)',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  status: Schema.Literals(['healthy', 'degraded', 'unhealthy']).annotate({
                    description: 'Overall health status',
                  }),
                  timestamp: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Current server time' }),
                }),
              ),
            ),
            example: { status: 'healthy', timestamp: '2026-03-09T12:00:00.000Z' },
          },
        },
      },
      '503': {
        description: 'System is unhealthy (status field will be "unhealthy")',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  status: Schema.Literals(['healthy', 'degraded', 'unhealthy']).annotate({
                    description: 'Overall health status',
                  }),
                  timestamp: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Current server time' }),
                }),
              ),
            ),
            example: { status: 'unhealthy', timestamp: '2026-03-09T12:00:00.000Z' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
