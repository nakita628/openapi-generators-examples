import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    describeRoute({
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'compareStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator('param', type({ stationName: 'string' })),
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
    validator('param', type({ stationName: 'string', period: 'string' })),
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
    validator('param', type({ easywindId: 'string' })),
    validator('query', type({ period: 'string' })),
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
    validator('param', type({ eventId: 'string' })),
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
    validator('param', type({ yatchclubid: 'string', language: 'string' })),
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
      type({
        latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    validator(
      'query',
      type({
        'inittime?': 'string',
        'endtime?': 'string',
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hours?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        weather: 'string',
        'wave?': 'string',
        'entryid?': 'string',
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
      type({
        latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    validator(
      'query',
      type({
        'inittime?': 'string',
        'endtime?': 'string',
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hours?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        weather: 'string',
        'wave?': 'string',
        'entryid?': 'string',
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
    validator('param', type({ stationName: 'string', period: 'string' })),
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
    validator('param', type({ stationName: 'string' })),
    validator('query', type({ period: 'string' })),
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
