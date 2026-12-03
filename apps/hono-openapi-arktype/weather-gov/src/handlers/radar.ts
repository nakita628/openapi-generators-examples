import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'reportingHost?': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'reportingHost?': 'string' })),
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
    validator('query', type({ 'published?': ISO8601IntervalSchema })),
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
      type({
        'stationType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Za-z0-9-]+$/)).array(),
        ),
        'reportingHost?': 'string',
        'host?': 'string',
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
    validator('param', type({ stationId: 'string' })),
    validator('query', type({ 'reportingHost?': 'string', 'host?': 'string' })),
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
    validator('param', type({ stationId: 'string' })),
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
    validator('param', type({ host: "'rds' | 'tds'" })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'arrived?': ISO8601IntervalSchema,
        'created?': ISO8601IntervalSchema,
        'published?': ISO8601IntervalSchema,
        'station?': 'string',
        'type?': 'string',
        'feed?': 'string',
        'resolution?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
    validator('param', type({ stationId: 'string' })),
    validator(
      'query',
      type({ 'time?': ISO8601IntervalSchema, 'interval?': ISO8601DurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
