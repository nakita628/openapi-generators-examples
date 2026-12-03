import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV10CompareStationStationNameIndexHandler = defineHandler({
  param: { '~standard': type({ stationName: 'string' })['~standard'] },
})

export const getV10GetAemetStationStationNamePeriodIndexHandler = defineHandler({
  param: { '~standard': type({ stationName: 'string', period: 'string' })['~standard'] },
})

export const getV10GetEasyWindEasywindIdIndexHandler = defineHandler({
  param: { '~standard': type({ easywindId: 'string' })['~standard'] },
  query: { '~standard': type({ period: 'string' })['~standard'] },
})

export const getV10GetEventStationsEventIdIndexHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
})

export const getV10GetForecastPointsYatchclubidLanguageLanguageHandler = defineHandler({
  param: { '~standard': type({ yatchclubid: 'string', language: 'string' })['~standard'] },
})

export const getV10GetForecastTimeSeriesLatitudeLongitudeIndexHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV10GetSocibWeatherStationStationNamePeriodIndexHandler = defineHandler({
  param: { '~standard': type({ stationName: 'string', period: 'string' })['~standard'] },
})

export const getV10GetWeatherDisplayStationNameIndexHandler = defineHandler({
  param: { '~standard': type({ stationName: 'string' })['~standard'] },
  query: { '~standard': type({ period: 'string' })['~standard'] },
})

export const getV10GetWebCamsIndexHandler = defineHandler({})
