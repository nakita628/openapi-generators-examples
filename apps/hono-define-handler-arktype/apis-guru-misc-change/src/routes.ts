import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiV1DonationsCarbonCalculateHandler = defineHandler({
  query: {
    '~standard': type({
      'origin_address?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'destination_address?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'distance_mi?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      weight_lb: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'transportation_method?': "'air' | 'truck' | 'rail' | 'sea'",
    })['~standard'],
  },
})

export const getApiV1DonationsCarbonStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const postApiV1DonationsCreateHandler = defineHandler({
  query: {
    '~standard': type({
      amount: 'string',
      nonprofit_id: 'string',
      funding_source: "'merchant' | 'customer'",
      'zip_code?': 'string',
    })['~standard'],
  },
})

export const getApiV1DonationsCryptoCalculateHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      currency: "'eth' | 'btc'",
    })['~standard'],
  },
})

export const getApiV1DonationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getApiV1DonationsShowHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1NonprofitsListHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getApiV1NonprofitsShowHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})
