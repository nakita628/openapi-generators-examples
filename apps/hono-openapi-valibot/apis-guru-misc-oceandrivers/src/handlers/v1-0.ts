import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    describeRoute({
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'compareStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator('param', v.object({ stationName: v.optional(v.string(), 'cnarenal') })),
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
      v.object({
        stationName: v.optional(v.string(), 'aeropuertopalma'),
        period: v.optional(v.string(), 'lastdata'),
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
    validator('param', v.object({ easywindId: v.optional(v.string(), 'EW013') })),
    validator('query', v.object({ period: v.optional(v.string(), 'latestdata') })),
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
    validator('param', v.object({ eventId: v.optional(v.string(), 'trofeoprincesasofia') })),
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
      v.object({ yatchclubid: v.optional(v.string(), 'cnarenal'), language: v.string() }),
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
      v.object({
        latitude: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '39.49',
          ),
          v.metadata({ default: 39.49 }),
        ),
        longitude: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '2.74',
          ),
          v.metadata({ default: 2.74 }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        inittime: v.optional(v.string()),
        endtime: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        hours: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        weather: v.string(),
        wave: v.optional(v.string()),
        entryid: v.optional(v.string()),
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
      v.object({
        latitude: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '39.49',
          ),
          v.metadata({ default: 39.49 }),
        ),
        longitude: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '2.74',
          ),
          v.metadata({ default: 2.74 }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        inittime: v.optional(v.string()),
        endtime: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        hours: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        weather: v.string(),
        wave: v.optional(v.string()),
        entryid: v.optional(v.string()),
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
      v.object({
        stationName: v.optional(v.string(), 'boyaenderrocat'),
        period: v.optional(v.string(), 'lastdata'),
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
    validator('param', v.object({ stationName: v.optional(v.string(), 'cnarenal') })),
    validator('query', v.object({ period: v.optional(v.string(), 'latestdata') })),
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
