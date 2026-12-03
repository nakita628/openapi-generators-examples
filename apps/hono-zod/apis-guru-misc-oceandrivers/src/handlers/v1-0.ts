import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    sValidator('param', z.object({ stationName: z.string().default('cnarenal') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getAemetStation/:stationName/:period/',
    sValidator(
      'param',
      z.object({
        stationName: z.string().default('aeropuertopalma'),
        period: z.string().default('lastdata'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEasyWind/:easywindId/',
    sValidator('param', z.object({ easywindId: z.string().default('EW013') })),
    sValidator('query', z.object({ period: z.string().default('latestdata') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEventStations/:eventId/',
    sValidator('param', z.object({ eventId: z.string().default('trofeoprincesasofia') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastPoints/:yatchclubid/language/:language',
    sValidator(
      'param',
      z.object({ yatchclubid: z.string().default('cnarenal'), language: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeries/:latitude/:longitude/',
    sValidator(
      'param',
      z.object({
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(39.49),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(2.74),
      }),
    ),
    sValidator(
      'query',
      z.object({
        inittime: z.string().exactOptional(),
        endtime: z.string().exactOptional(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        weather: z.string(),
        wave: z.string().exactOptional(),
        entryid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeriesWrf/:latitude/:longitude/',
    sValidator(
      'param',
      z.object({
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(39.49),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(2.74),
      }),
    ),
    sValidator(
      'query',
      z.object({
        inittime: z.string().exactOptional(),
        endtime: z.string().exactOptional(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        weather: z.string(),
        wave: z.string().exactOptional(),
        entryid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getSocibWeatherStation/:stationName/:period/',
    sValidator(
      'param',
      z.object({
        stationName: z.string().default('boyaenderrocat'),
        period: z.string().default('lastdata'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getWeatherDisplay/:stationName/',
    sValidator('param', z.object({ stationName: z.string().default('cnarenal') })),
    sValidator('query', z.object({ period: z.string().default('latestdata') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1.0/getWebCams/', (c) => { throw new Error('Not implemented') })
