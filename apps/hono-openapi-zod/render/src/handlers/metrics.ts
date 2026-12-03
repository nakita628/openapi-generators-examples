import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  _400MetricsBadRequestResponse,
  _400TaskRunMetricsBadRequestResponse,
  _404NotFoundResponse,
  _500InternalServerErrorResponse,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cpu',
    describeRoute({
      summary: 'Get CPU usage',
      description: 'Get CPU usage for one or more resources.\n',
      operationId: 'get-cpu',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: 'A successful response',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z
                      .object({
                        labels: z
                          .array(
                            z
                              .object({
                                field: z.string().meta({ examples: ['service'] }),
                                value: z.string().meta({ examples: ['srv-xxxxx'] }),
                              })
                              .meta({ description: 'A time series datapoint label' }),
                          )
                          .meta({ description: 'List of labels describing the time series' }),
                        values: z
                          .array(
                            z
                              .object({
                                timestamp: z.iso
                                  .datetime({ offset: true })
                                  .meta({ examples: ['2021-06-17T08:15:30Z'] }),
                                value: z.number().meta({ examples: [1] }),
                              })
                              .meta({ description: 'A time series datapoint value' }),
                          )
                          .meta({ description: 'The values of the time series' }),
                        unit: z.string().meta({ examples: ['GB'] }),
                      })
                      .meta({ description: 'A time series data point' }),
                  )
                  .meta({ description: 'A collection of time series' }),
              ),
            },
          },
        },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resolutionSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(30),
          )
          .default(60)
          .meta({ examples: [60] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['srv-xxxxx'] })
          .exactOptional(),
        project: z
          .string()
          .meta({ examples: ['prj-xxxxx'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['evm-xxxxx'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['srv-xxxxx-yyyy'] })
          .exactOptional(),
        aggregationMethod: z.enum(['AVG', 'MAX', 'MIN']).exactOptional(),
        region: z
          .string()
          .meta({ examples: ['oregon'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/cpu-limit',
    describeRoute({
      summary: 'Get CPU limit',
      description: 'Get the CPU limit for one or more resources.\n',
      operationId: 'get-cpu-limit',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/cpu-target',
    describeRoute({
      summary: 'Get CPU target',
      description: 'Get CPU target for one or more resources.\n',
      operationId: 'get-cpu-target',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/memory',
    describeRoute({
      summary: 'Get memory usage',
      description: 'Get memory usage for one or more resources.\n',
      operationId: 'get-memory',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/memory-limit',
    describeRoute({
      summary: 'Get memory limit',
      description: 'Get the memory limit for one or more resources.\n',
      operationId: 'get-memory-limit',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/memory-target',
    describeRoute({
      summary: 'Get memory target',
      description: 'Get memory target for one or more resources.\n',
      operationId: 'get-memory-target',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/http-requests',
    describeRoute({
      summary: 'Get HTTP request count',
      description: 'Get the HTTP request count for one or more resources.\n',
      operationId: 'get-http-requests',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        aggregateBy: z.enum(['statusCode', 'host']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/http-latency',
    describeRoute({
      summary: 'Get HTTP latency',
      description: 'Get HTTP latency metrics for one or more resources.\n',
      operationId: 'get-http-latency',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        host: z
          .string()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: ['/graphql'] })
          .exactOptional(),
        quantile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [0.99] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/bandwidth',
    describeRoute({
      summary: 'Get bandwidth usage',
      description: 'Get bandwidth usage for one or more resources.\n',
      operationId: 'get-bandwidth',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['srv-xxxxx'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/bandwidth-sources',
    describeRoute({
      summary: 'Get bandwidth usage breakdown by traffic source',
      description:
        'Get bandwidth usage for one or more resources broken down by traffic source (HTTP, WebSocket, NAT, PrivateLink).\n\nReturns hourly data points with traffic source breakdown. Traffic source data is available from March 9, 2025 onwards.\nQueries for earlier dates will return a 400 Bad Request error.\n',
      operationId: 'get-bandwidth-sources',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: 'A successful response with traffic source breakdown',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z
                    .array(
                      z.object({
                        labels: z
                          .object({
                            resource: z
                              .string()
                              .meta({ examples: ['srv-abc123'] })
                              .exactOptional(),
                            trafficSource: z
                              .enum(['total', 'http', 'websocket', 'nat', 'privatelink'])
                              .meta({ examples: ['http'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        values: z
                          .array(
                            z.object({
                              timestamp: z
                                .int()
                                .meta({ examples: [1709856000] })
                                .exactOptional(),
                              value: z
                                .number()
                                .meta({ examples: [100] })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
              example: {
                data: [
                  {
                    labels: { resource: 'srv-abc123', trafficSource: 'total' },
                    values: [
                      { timestamp: 1709856000, value: 125.5 },
                      { timestamp: 1709859600, value: 98.2 },
                    ],
                  },
                  {
                    labels: { resource: 'srv-abc123', trafficSource: 'http' },
                    values: [
                      { timestamp: 1709856000, value: 100 },
                      { timestamp: 1709859600, value: 75.8 },
                    ],
                  },
                  {
                    labels: { resource: 'srv-abc123', trafficSource: 'websocket' },
                    values: [
                      { timestamp: 1709856000, value: 25.5 },
                      { timestamp: 1709859600, value: 22.4 },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': {
          description:
            "Bad request, such as a time range that predates traffic source\ndata availability. The error body's optional `code` field\nidentifies specific failures that clients can handle\nmachine-readably.\n\nError codes:\n- `too_many_resources`: the query requests more resources than\n  the breakdown supports (maximum 30), whether they are named\n  with `resource` or come from a `project` or `environment`\n  filter\n- `multiple_regions`: the queried resources span more than one\n  region\n",
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: { message: 'bandwidth sources data is only available after 2025-03-09' },
            },
          },
        },
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/disk-usage',
    describeRoute({
      summary: 'Get disk usage',
      description: 'Get persistent disk usage for one or more resources.\n',
      operationId: 'get-disk-usage',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/disk-capacity',
    describeRoute({
      summary: 'Get disk capacity',
      description: 'Get persistent disk capacity for one or more resources.\n',
      operationId: 'get-disk-capacity',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/instance-count',
    describeRoute({
      summary: 'Get instance count',
      description: 'Get the instance count for one or more resources.\n',
      operationId: 'get-instance-count',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/active-connections',
    describeRoute({
      summary: 'Get active connection count',
      description:
        'Get the number of active connections for one or more Postgres databases or Redis instances.\n',
      operationId: 'get-active-connections',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['dpg-xxxxx,red-xxxxx'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/replication-lag',
    describeRoute({
      summary: 'Get replica lag',
      description: 'Get seconds of replica lag of a Postgres replica.\n',
      operationId: 'get-replication-lag',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['dpg-xxxxx'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/filters/application',
    describeRoute({
      summary: 'List queryable instance values',
      description: 'List instance values to filter by for one or more resources.\n',
      operationId: 'list-application-filter-values',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: 'A successful response',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      filter: z.literal('instance').exactOptional(),
                      values: z
                        .array(z.string().meta({ examples: ['srv-xxxxx-yyyy'] }))
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'A collection of filter values for application metrics' }),
              ),
            },
          },
        },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/filters/http',
    describeRoute({
      summary: 'List queryable status codes and host values',
      description: 'List status codes and host values to filter by for one or more resources.\n',
      operationId: 'list-http-filter-values',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: 'A successful response',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      filter: z.enum(['host', 'statusCode']).exactOptional(),
                      values: z
                        .array(z.string().meta({ examples: ['api.example.com'] }))
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'A collection of filter values for HTTP metrics' }),
              ),
            },
          },
        },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        statusCode: z
          .string()
          .meta({ examples: ['200'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/filters/path',
    describeRoute({
      summary: 'List queryable paths',
      description:
        'The path suggestions are based on the most recent 5000 log lines as filtered by the provided filters',
      operationId: 'list-path-filter-values',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: 'A successful response',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(z.string().meta({ examples: ['/user/*'] }))
                  .meta({ description: 'A collection of suggested paths to filter by' }),
              ),
            },
          },
        },
        '400': _400MetricsBadRequestResponse,
        '404': _404NotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/task-runs-queued',
    describeRoute({
      summary: 'Get task runs queued count',
      description: 'Get the total number of task runs queued for one or more tasks.\n',
      operationId: 'get-task-runs-queued',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400TaskRunMetricsBadRequestResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['tsk-xxxxx'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/task-runs-completed',
    describeRoute({
      summary: 'Get task runs completed count',
      description:
        'Get the total number of task runs completed for one or more tasks. Optionally filter by state (succeeded/failed) or aggregate by state.\n',
      operationId: 'get-task-runs-completed',
      tags: ['Metrics'],
      responses: {
        '200': { $ref: '#/paths/~1metrics~1cpu/get/responses/200' },
        '400': _400TaskRunMetricsBadRequestResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        state: z.enum(['succeeded', 'failed']).exactOptional(),
        aggregateBy: z.literal('state').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
