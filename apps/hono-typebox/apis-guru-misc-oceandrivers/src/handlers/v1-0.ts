import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    tbValidator(
      'param',
      Type.Object({ stationName: Type.Optional(Type.String({ default: 'cnarenal' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getAemetStation/:stationName/:period/',
    tbValidator(
      'param',
      Type.Object({
        stationName: Type.Optional(Type.String({ default: 'aeropuertopalma' })),
        period: Type.Optional(Type.String({ default: 'lastdata' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEasyWind/:easywindId/',
    tbValidator(
      'param',
      Type.Object({ easywindId: Type.Optional(Type.String({ default: 'EW013' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({ period: Type.Optional(Type.String({ default: 'latestdata' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEventStations/:eventId/',
    tbValidator(
      'param',
      Type.Object({ eventId: Type.Optional(Type.String({ default: 'trofeoprincesasofia' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastPoints/:yatchclubid/language/:language',
    tbValidator(
      'param',
      Type.Object({
        yatchclubid: Type.Optional(Type.String({ default: 'cnarenal' })),
        language: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeries/:latitude/:longitude/',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeriesWrf/:latitude/:longitude/',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getSocibWeatherStation/:stationName/:period/',
    tbValidator(
      'param',
      Type.Object({
        stationName: Type.Optional(Type.String({ default: 'boyaenderrocat' })),
        period: Type.Optional(Type.String({ default: 'lastdata' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getWeatherDisplay/:stationName/',
    tbValidator(
      'param',
      Type.Object({ stationName: Type.Optional(Type.String({ default: 'cnarenal' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({ period: Type.Optional(Type.String({ default: 'latestdata' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1.0/getWebCams/', (c) => { throw new Error('Not implemented') })
