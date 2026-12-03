import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApiV2ListFederationsHandler = defineHandler({
  header: { '~standard': type({ 'x-rapidapi-key?': 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'data?': 'string[]' })['~standard'] },
})

export const getApiV2ListMarketsHandler = defineHandler({
  header: { '~standard': type({ 'x-rapidapi-key?': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type({ 'all?': 'string[]', 'allowed_for_your_subscription?': 'string[]' }),
    })['~standard'],
  },
})

export const getApiV2PerformanceStatsHandler = defineHandler({
  header: { '~standard': type({ 'x-rapidapi-key?': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type({
        'accuracy?': type({
          'last_14_days?': 'number',
          'last_30_days?': 'number',
          'last_7_days?': 'number',
          'yesterday?': 'number',
        }),
        'details?': type({
          'last_14_days?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
          'last_30_days?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
          'last_7_days?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
          'yesterday?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
        }),
        'market?': 'string',
      }),
    })['~standard'],
  },
})

export const getApiV2PredictionsHandler = defineHandler({
  header: { '~standard': type({ 'x-rapidapi-key?': 'string.uuid' })['~standard'] },
})

export const getApiV2PredictionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(type({})).array() })['~standard'] },
})
