import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getLatestBaseCurrencyHandler = defineHandler({
  param: { '~standard': type({ base_currency: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'base?': type('string').describe('The currency code you supplied as base in your request'),
      'date?': type('string').describe('The date these exchange rates are for'),
      'rates?': type({ '[string]': 'number' }).describe(
        'Each supported currency code in terms of the base currency',
      ),
      'time_last_updated?': type('number.integer').describe(
        'The epoch time this set of exchange rates was generated',
      ),
    })['~standard'],
  },
})
