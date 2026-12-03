import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ISO8601DurationSchema, ErrorResponse } from '../components'

export const radarHandler = new Hono()
  .get(
    '/radar/servers',
    describeRoute({
      description: 'Returns a list of radar servers',
      operationId: 'radar_servers',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
            'X-Api-Key': { $ref: '#/components/headers/X-Api-Key' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', z.object({ reportingHost: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/servers/:id',
    describeRoute({
      description: 'Returns metadata about a given radar server',
      operationId: 'radar_server',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ reportingHost: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/spgds',
    describeRoute({
      description: 'Returns a list of radar spgds',
      operationId: 'radar_spgds',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        published: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations',
    describeRoute({
      description: 'Returns a list of radar stations',
      operationId: 'radar_stations',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: {} },
            'application/ld+json': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        stationType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Za-z0-9-]+$/)),
          )
          .exactOptional(),
        reportingHost: z.string().exactOptional(),
        host: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId',
    describeRoute({
      description: 'Returns metadata about a given radar station',
      operationId: 'radar_station',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: {} },
            'application/ld+json': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ stationId: z.string() })),
    validator(
      'query',
      z.object({ reportingHost: z.string().exactOptional(), host: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId/alarms',
    describeRoute({
      description: 'Returns metadata about a given radar station alarms',
      operationId: 'radar_station_alarms',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ stationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/queues/:host',
    describeRoute({
      description: 'Returns metadata about a given radar queue',
      operationId: 'radar_queue',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ host: z.enum(['rds', 'tds']) })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .exactOptional(),
        arrived: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        created: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        published: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        station: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed: z.string().exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/profilers/:stationId',
    describeRoute({
      description: 'Returns metadata about a given radar wind profiler',
      operationId: 'radar_profiler',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ stationId: z.string() })),
    validator(
      'query',
      z.object({
        time: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        interval: ISO8601DurationSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
