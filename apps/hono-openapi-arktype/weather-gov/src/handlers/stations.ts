import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AreaCodeSchema,
  DateSchema,
  ObservationStationGeoJsonSchema,
  ObservationStationJsonLdSchema,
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
    validator('param', type({ stationId: 'string' })),
    validator(
      'query',
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
    validator('param', type({ stationId: 'string' })),
    validator(
      'query',
      type({
        'require_qc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/observations/:time',
    describeRoute({
      description: 'Returns a single observation.',
      operationId: 'station_observation_time',
      responses: { '200': ObservationResponse, default: ErrorResponse },
    }),
    validator(
      'param',
      type({
        stationId: 'string',
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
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
    validator('param', type({ stationId: 'string' })),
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
    validator('param', type({ stationId: 'string', date: DateSchema, time: TimeSchema })),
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
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'state?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AreaCodeSchema).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'cursor?': 'string',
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
    validator('param', type({ stationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
