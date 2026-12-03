import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getConvertcurrencyHandler = defineHandler({
  query: {
    '~standard': type({ license: 'string', from: 'string', to: 'string', amount: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'Code?': 'string',
      'Converted?': 'string',
      'Credits?': 'string',
      'Currency?': 'string',
    })['~standard'],
  },
})
