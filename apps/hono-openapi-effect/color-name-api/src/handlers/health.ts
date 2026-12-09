import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'healthCheck',
    summary: 'Health check endpoint',
    description:
      'Returns the health status of the API. This endpoint is useful for monitoring,\nuptime checks, and load balancer health checks. Always returns a 200 status\nwhen the API is operational.\n',
    responses: {
      '200': {
        description: 'OK - API is healthy and operational',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  status: Schema.optionalKey(
                    Schema.Literal('ok').annotate({ jsonSchemaExamples: ['ok'] }),
                  ),
                  timestamp: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ jsonSchemaExamples: ['2025-12-08T10:30:00.000Z'] }),
                  ),
                }),
              ),
            ),
            example: { status: 'ok', timestamp: '2025-12-08T10:30:00.000Z' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
