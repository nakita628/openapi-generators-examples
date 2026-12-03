import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    describeRoute({
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'compareStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator('param', z.object({ stationName: z.string().default('cnarenal') })),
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
      z.object({
        stationName: z.string().default('aeropuertopalma'),
        period: z.string().default('lastdata'),
      }),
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
    validator('param', z.object({ easywindId: z.string().default('EW013') })),
    validator('query', z.object({ period: z.string().default('latestdata') })),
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
    validator('param', z.object({ eventId: z.string().default('trofeoprincesasofia') })),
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
      z.object({ yatchclubid: z.string().default('cnarenal'), language: z.string() }),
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
    validator(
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
    describeRoute({
      description: 'Get timeseries forecast information<br/>None',
      operationId: 'getForecastTimeSeriesWrf',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Get data from the socib bahia de palma buoy<br/>None',
      operationId: 'getSocibWeatherStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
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
    describeRoute({
      description: 'Get data from the weather display software<br/>None',
      operationId: 'getWeatherDisplay',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator('param', z.object({ stationName: z.string().default('cnarenal') })),
    validator('query', z.object({ period: z.string().default('latestdata') })),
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
