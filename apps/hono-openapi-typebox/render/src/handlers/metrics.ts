import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  _400MetricsBadRequestResponse,
  _400TaskRunMetricsBadRequestResponse,
  _404NotFoundResponse,
  _500InternalServerErrorResponse,
} from '../components'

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        labels: Type.Array(
                          Type.Object(
                            {
                              field: Type.String({ examples: ['service'] }),
                              value: Type.String({ examples: ['srv-xxxxx'] }),
                            },
                            { description: 'A time series datapoint label' },
                          ),
                          { description: 'List of labels describing the time series' },
                        ),
                        values: Type.Array(
                          Type.Object(
                            {
                              timestamp: Type.String({
                                format: 'date-time',
                                examples: ['2021-06-17T08:15:30Z'],
                              }),
                              value: Type.Number({ examples: [1] }),
                            },
                            { description: 'A time series datapoint value' },
                          ),
                          { description: 'The values of the time series' },
                        ),
                        unit: Type.String({ examples: ['GB'] }),
                      },
                      { description: 'A time series data point' },
                    ),
                    { description: 'A collection of time series' },
                  ),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          resolutionSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '60',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 30,
                () => 'must be >= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resource: Type.Optional(Type.String({ examples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] })),
          service: Type.Optional(Type.String({ examples: ['srv-xxxxx'] })),
          project: Type.Optional(Type.String({ examples: ['prj-xxxxx'] })),
          environment: Type.Optional(Type.String({ examples: ['evm-xxxxx'] })),
          instance: Type.Optional(Type.String({ examples: ['srv-xxxxx-yyyy'] })),
          aggregationMethod: Type.Optional(
            Type.Union([Type.Literal('AVG'), Type.Literal('MAX'), Type.Literal('MIN')]),
          ),
          region: Type.Optional(Type.String({ examples: ['oregon'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          aggregateBy: Type.Optional(
            Type.Union([Type.Literal('statusCode'), Type.Literal('host')]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          host: Type.Optional(Type.String({ examples: ['example.com'] })),
          path: Type.Optional(Type.String({ examples: ['/graphql'] })),
          quantile: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          resource: Type.Optional(Type.String({ examples: ['srv-xxxxx'] })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          labels: Type.Optional(
                            Type.Object({
                              resource: Type.Optional(Type.String({ examples: ['srv-abc123'] })),
                              trafficSource: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('total'),
                                    Type.Literal('http'),
                                    Type.Literal('websocket'),
                                    Type.Literal('nat'),
                                    Type.Literal('privatelink'),
                                  ],
                                  { examples: ['http'] },
                                ),
                              ),
                            }),
                          ),
                          values: Type.Optional(
                            Type.Array(
                              Type.Object({
                                timestamp: Type.Optional(Type.Integer({ examples: [1709856000] })),
                                value: Type.Optional(Type.Number({ examples: [100] })),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          resource: Type.Optional(Type.String({ examples: ['dpg-xxxxx,red-xxxxx'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          resource: Type.Optional(Type.String({ examples: ['dpg-xxxxx'] })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      filter: Type.Optional(Type.Literal('instance')),
                      values: Type.Optional(
                        Type.Array(Type.String({ examples: ['srv-xxxxx-yyyy'] })),
                      ),
                    }),
                    { description: 'A collection of filter values for application metrics' },
                  ),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      filter: Type.Optional(
                        Type.Union([Type.Literal('host'), Type.Literal('statusCode')]),
                      ),
                      values: Type.Optional(
                        Type.Array(Type.String({ examples: ['api.example.com'] })),
                      ),
                    }),
                    { description: 'A collection of filter values for HTTP metrics' },
                  ),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          statusCode: Type.Optional(Type.String({ examples: ['200'] })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(Type.String({ examples: ['/user/*'] }), {
                    description: 'A collection of suggested paths to filter by',
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          resource: Type.Optional(Type.String({ examples: ['tsk-xxxxx'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          state: Type.Optional(Type.Union([Type.Literal('succeeded'), Type.Literal('failed')])),
          aggregateBy: Type.Optional(Type.Literal('state')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
