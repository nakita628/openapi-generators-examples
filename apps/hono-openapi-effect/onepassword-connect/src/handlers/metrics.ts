import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    operationId: 'GetPrometheusMetrics',
    tags: ['Metrics'],
    description: 'See Prometheus documentation for a complete data model.',
    summary: 'Query server for exposed Prometheus metrics',
    servers: [{ url: 'http://localhost:8080' }],
    responses: {
      '200': {
        description: 'Successfully returned Prometheus metrics',
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '# HELP go_gc_duration_seconds A summary of the pause duration of garbage collection cycles.\n# TYPE go_gc_duration_seconds summary\ngo_gc_duration_seconds{quantile="0"} 2.9153e-05\ngo_gc_duration_seconds{quantile="0.25"} 6.2832e-05\ngo_gc_duration_seconds{quantile="0.5"} 9.7187e-05\ngo_gc_duration_seconds{quantile="0.75"} 0.000112967\ngo_gc_duration_seconds{quantile="1"} 0.000215819\ngo_gc_duration_seconds_sum 0.001376862\ngo_gc_duration_seconds_count 14\n',
                  ],
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
