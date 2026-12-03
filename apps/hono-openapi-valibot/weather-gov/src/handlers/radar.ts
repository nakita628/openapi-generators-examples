import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ISO8601DurationSchema, ISO8601IntervalSchema, ErrorResponse } from '../components'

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
    validator('query', v.partial(v.object({ reportingHost: v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ reportingHost: v.string() }))),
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
    validator('query', v.partial(v.object({ published: ISO8601IntervalSchema }))),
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
      v.partial(
        v.object({
          stationType: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/))),
          ),
          reportingHost: v.string(),
          host: v.string(),
        }),
      ),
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
    validator('param', v.object({ stationId: v.string() })),
    validator('query', v.partial(v.object({ reportingHost: v.string(), host: v.string() }))),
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
    validator('param', v.object({ stationId: v.string() })),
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
    validator('param', v.object({ host: v.picklist(['rds', 'tds']) })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50000),
          ),
          arrived: ISO8601IntervalSchema,
          created: ISO8601IntervalSchema,
          published: ISO8601IntervalSchema,
          station: v.string(),
          type: v.string(),
          feed: v.string(),
          resolution: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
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
    validator('param', v.object({ stationId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ time: ISO8601IntervalSchema, interval: ISO8601DurationSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
