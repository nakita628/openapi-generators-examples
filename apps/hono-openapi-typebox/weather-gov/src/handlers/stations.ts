import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const stationsHandler = new Hono()
  .get(
    '/stations/:stationId/observations',
    describeRoute({
      description: 'Returns a list of observations for a given station',
      operationId: 'station_observation_list',
      responses: { '200': ObservationCollectionResponse, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          cursor: Type.Optional(Type.String()),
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
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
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
    '/stations/:stationId/observations/latest',
    describeRoute({
      description: 'Returns the latest observation for a station',
      operationId: 'station_observation_latest',
      responses: { '200': ObservationResponse, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          require_qc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ stationId: Type.String(), time: Type.String({ format: 'date-time' }) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ stationId: Type.String() }))),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ stationId: Type.String(), date: DateSchema, time: TimeSchema }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String())),
          state: Type.Optional(Type.Array(AreaCodeSchema)),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
        }),
      ),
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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(ObservationStationGeoJsonSchema)),
            },
            'application/ld+json': {
              schema: resolver(toStandardSchemaV1(ObservationStationJsonLdSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
