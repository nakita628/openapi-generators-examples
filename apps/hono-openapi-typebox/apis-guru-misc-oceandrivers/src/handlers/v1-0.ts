import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    describeRoute({
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'compareStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ stationName: Type.Optional(Type.String({ default: 'cnarenal' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getAemetStation/:stationName/:period/',
    describeRoute({
      description: 'Get data from the aemet stations<br/>None',
      operationId: 'getAemetStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stationName: Type.Optional(Type.String({ default: 'aeropuertopalma' })),
          period: Type.Optional(Type.String({ default: 'lastdata' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEasyWind/:easywindId/',
    describeRoute({
      description: 'Get data from the easywind weather stations<br/>None',
      operationId: 'getEasywind',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ easywindId: Type.Optional(Type.String({ default: 'EW013' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ period: Type.Optional(Type.String({ default: 'latestdata' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEventStations/:eventId/',
    describeRoute({
      description: 'Get stations in an event<br/>None',
      operationId: 'getEventStations',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ eventId: Type.Optional(Type.String({ default: 'trofeoprincesasofia' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastPoints/:yatchclubid/language/:language',
    describeRoute({
      description: 'Get forecast points of a yatchclub<br/>None',
      operationId: 'getForecastPoints',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          yatchclubid: Type.Optional(Type.String({ default: 'cnarenal' })),
          language: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeries/:latitude/:longitude/',
    describeRoute({
      description: 'Get timeseries forecast information<br/>None',
      operationId: 'getForecastTimeSeries',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '39.49',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '2.74',
                }),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          inittime: Type.Optional(Type.String()),
          endtime: Type.Optional(Type.String()),
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          hours: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          weather: Type.String(),
          wave: Type.Optional(Type.String()),
          entryid: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeriesWrf/:latitude/:longitude/',
    describeRoute({
      description: 'Get timeseries forecast information<br/>None',
      operationId: 'getForecastTimeSeriesWrf',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '39.49',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '2.74',
                }),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          inittime: Type.Optional(Type.String()),
          endtime: Type.Optional(Type.String()),
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          hours: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          weather: Type.String(),
          wave: Type.Optional(Type.String()),
          entryid: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getSocibWeatherStation/:stationName/:period/',
    describeRoute({
      description: 'Get data from the socib bahia de palma buoy<br/>None',
      operationId: 'getSocibWeatherStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stationName: Type.Optional(Type.String({ default: 'boyaenderrocat' })),
          period: Type.Optional(Type.String({ default: 'lastdata' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getWeatherDisplay/:stationName/',
    describeRoute({
      description: 'Get data from the weather display software<br/>None',
      operationId: 'getWeatherDisplay',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ stationName: Type.Optional(Type.String({ default: 'cnarenal' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ period: Type.Optional(Type.String({ default: 'latestdata' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getWebCams/',
    describeRoute({
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'getWebCams',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
