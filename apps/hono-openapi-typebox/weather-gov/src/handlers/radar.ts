import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ISO8601DurationSchema, ISO8601IntervalSchema, ErrorResponse } from '../components'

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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ reportingHost: Type.Optional(Type.String()) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ reportingHost: Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(Type.Object({ published: Type.Optional(ISO8601IntervalSchema) })),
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
      toStandardSchemaV1(
        Type.Object({
          stationType: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Za-z0-9-]+$' }))),
          reportingHost: Type.Optional(Type.String()),
          host: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ stationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          reportingHost: Type.Optional(Type.String()),
          host: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ stationId: Type.String() }))),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ host: Type.Union([Type.Literal('rds'), Type.Literal('tds')]) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          arrived: Type.Optional(ISO8601IntervalSchema),
          created: Type.Optional(ISO8601IntervalSchema),
          published: Type.Optional(ISO8601IntervalSchema),
          station: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          feed: Type.Optional(Type.String()),
          resolution: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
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
    validator('param', toStandardSchemaV1(Type.Object({ stationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(ISO8601IntervalSchema),
          interval: Type.Optional(ISO8601DurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
