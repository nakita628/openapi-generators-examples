import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({ error: 'string' })

export type Error = typeof ErrorSchema.infer

export const ForecastSchema = type({ uv: 'number', uv_time: 'string' })

export type Forecast = typeof ForecastSchema.infer

export const ForecastResultSchema = type(ForecastSchema)
  .array()
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)

export type ForecastResult = typeof ForecastResultSchema.infer

export const ProtectionResultSchema = type({
  ozone: 'number',
  ozone_time: 'string',
  uv: 'number',
  uv_max: 'number',
  uv_max_time: 'string',
  uv_time: 'string',
})

export type ProtectionResult = typeof ProtectionResultSchema.infer

export const UvIndexResultSchema = type({
  from_time: 'string',
  from_uv: 'number',
  to_time: 'string',
  to_uv: 'number',
})

export type UvIndexResult = typeof UvIndexResultSchema.infer

export const getForecastHandler = defineHandler({
  query: {
    '~standard': type({
      lat: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('latitude, from -90.00 to 90.00'),
      lng: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('longitude, from -180.00 to 180.00'),
      'alt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        ),
      'ozone?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        ),
      'dt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'UTC datetime in ISO-8601 format, now by default. Use that parameter to get UV Index Forecast for any point in time.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-access-token': type('string').describe(
        'This header is used to send data that contains your OpenUV API key',
      ),
    })['~standard'],
  },
  response: { '~standard': type(ForecastResultSchema).array()['~standard'] },
})

export const getProtectionHandler = defineHandler({
  query: {
    '~standard': type({
      lat: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('latitude, from -90.00 to 90.00'),
      lng: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('longitude, from -180.00 to 180.00'),
      from: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('UV Index from value for protection datetime lookup. From 0 to 40.'),
      to: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('UV Index to value for protection datetime lookup. From 0 to 40.'),
      'alt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        ),
      'ozone?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-access-token': type('string').describe(
        'This header is used to send data that contains your OpenUV API key',
      ),
    })['~standard'],
  },
  response: { '~standard': ProtectionResultSchema['~standard'] },
})

export const getUvHandler = defineHandler({
  query: {
    '~standard': type({
      lat: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('latitude, from -90.00 to 90.00'),
      lng: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('longitude, from -180.00 to 180.00'),
      'alt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        ),
      'ozone?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        ),
      'dt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'UTC datetime in ISO-8601 format, now by default. Use that parameter to get UV Index Forecast for any point in time.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-access-token': type('string').describe(
        'This header is used to send data that contains your OpenUV API key',
      ),
    })['~standard'],
  },
  response: { '~standard': UvIndexResultSchema['~standard'] },
})
