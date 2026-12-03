import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DateSchema,
  MarineAreaCodeSchema,
  ObservationStationGeoJsonSchema,
  ObservationStationJsonLdSchema,
  StateTerritoryCodeSchema,
  TimeSchema,
  ErrorResponse,
  ObservationResponse,
  ObservationCollectionResponse,
  ObservationStationCollectionResponse,
} from '../components'

export const stationsHandler = new Hono()
  .get(
    '/stations/:stationId/observations',
    describeRoute({
      description: 'Returns a list of observations for a given station',
      operationId: 'station_observation_list',
      responses: { '200': ObservationCollectionResponse, default: ErrorResponse },
    }),
    validator('param', z.object({ stationId: z.string() })),
    validator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/observations/latest',
    describeRoute({
      description: 'Returns the latest observation for a station',
      operationId: 'station_observation_latest',
      responses: { '200': ObservationResponse, default: ErrorResponse },
    }),
    validator('param', z.object({ stationId: z.string() })),
    validator('query', z.object({ require_qc: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/observations/:time',
    describeRoute({
      description: 'Returns a single observation.',
      operationId: 'station_observation_time',
      responses: { '200': ObservationResponse, default: ErrorResponse },
    }),
    validator('param', z.object({ stationId: z.string(), time: z.iso.datetime({ offset: true }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/tafs',
    describeRoute({
      description: 'Returns Terminal Aerodrome Forecasts for the specified airport station.',
      operationId: 'tafs',
      responses: {
        '200': { description: 'success', content: { 'application/ld+json': { schema: {} } } },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ stationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/tafs/:date/:time',
    describeRoute({
      description: 'Returns a single Terminal Aerodrome Forecast.',
      operationId: 'taf',
      responses: {
        '200': {
          description: 'success',
          content: { 'application/vnd.wmo.iwxxm+xml': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ stationId: z.string(), date: DateSchema, time: TimeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations',
    describeRoute({
      description: 'Returns a list of observation stations.',
      operationId: 'obs_stations',
      responses: { '200': ObservationStationCollectionResponse, default: ErrorResponse },
    }),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
                .meta({ description: 'State/territory codes and marine area codes' }),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId',
    describeRoute({
      description: 'Returns metadata about a given observation station',
      operationId: 'obs_station',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(ObservationStationGeoJsonSchema) },
            'application/ld+json': { schema: resolver(ObservationStationJsonLdSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ stationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
