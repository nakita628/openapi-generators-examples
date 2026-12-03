import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    sValidator('param', type({ stationName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getAemetStation/:stationName/:period/',
    sValidator('param', type({ stationName: 'string', period: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEasyWind/:easywindId/',
    sValidator('param', type({ easywindId: 'string' })),
    sValidator('query', type({ period: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEventStations/:eventId/',
    sValidator('param', type({ eventId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastPoints/:yatchclubid/language/:language',
    sValidator('param', type({ yatchclubid: 'string', language: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeries/:latitude/:longitude/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ stationName: 'string', period: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getWeatherDisplay/:stationName/',
    sValidator('param', type({ stationName: 'string' })),
    sValidator('query', type({ period: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1.0/getWebCams/', (c) => { throw new Error('Not implemented') })
