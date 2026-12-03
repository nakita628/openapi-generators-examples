import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.String({
                  examples: [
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
