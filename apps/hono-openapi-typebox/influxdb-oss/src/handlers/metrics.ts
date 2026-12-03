import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GeneralServerErrorResponse } from '../components'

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
    operationId: 'GetMetrics',
    tags: ['Metrics', 'System information endpoints'],
    summary: 'Retrieve workload performance metrics',
    description:
      'Returns metrics about the workload performance of an InfluxDB instance.\n\nUse this endpoint to get performance, resource, and usage metrics.\n\n#### Related guides\n\n- For the list of metrics categories, see [InfluxDB OSS metrics](https://docs.influxdata.com/influxdb/latest/reference/internals/metrics/).\n- Learn how to use InfluxDB to [scrape Prometheus metrics](https://docs.influxdata.com/influxdb/latest/write-data/developer-tools/scrape-prometheus-metrics/).\n- Learn how InfluxDB [parses the Prometheus exposition format](https://docs.influxdata.com/influxdb/latest/reference/prometheus-metrics/).\n',
    servers: [{ url: '' }],
    responses: {
      '200': {
        description:
          'Success. The response body contains metrics in\n[Prometheus plain-text exposition format](https://prometheus.io/docs/instrumenting/exposition_formats)\nMetrics contain a name, an optional set of key-value pairs, and a value.\n\nThe following descriptors precede each metric:\n\n- `HELP`: description of the metric\n- `TYPE`: [Prometheus metric type](https://prometheus.io/docs/concepts/metric_types/) (`counter`, `gauge`, `histogram`, or `summary`)\n',
        content: {
          'text/plain': {
            schema: resolver(
              toStandardSchemaV1(
                Type.String({
                  externalDocs: {
                    description: 'Prometheus exposition formats',
                    url: 'https://prometheus.io/docs/instrumenting/exposition_formats',
                  },
                }),
              ),
            ),
            examples: {
              expositionResponse: {
                summary: 'Metrics in plain text',
                value:
                  '# HELP go_threads Number of OS threads created.\n# TYPE go_threads gauge\ngo_threads 19\n# HELP http_api_request_duration_seconds Time taken to respond to HTTP request\n# TYPE http_api_request_duration_seconds histogram\nhttp_api_request_duration_seconds_bucket{handler="platform",method="GET",path="/:fallback_path",response_code="200",status="2XX",user_agent="curl",le="0.005"} 4\nhttp_api_request_duration_seconds_bucket{handler="platform",method="GET",path="/:fallback_path",response_code="200",status="2XX",user_agent="curl",le="0.01"} 4\nhttp_api_request_duration_seconds_bucket{handler="platform",method="GET",path="/:fallback_path",response_code="200",status="2XX",user_agent="curl",le="0.025"} 5\n',
              },
            },
          },
        },
      },
      default: GeneralServerErrorResponse,
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
