import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetcurrencyrateHandler = defineHandler({
  query: { '~standard': type({ license: 'string', symbol: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Code?': 'string',
      'Country?': 'string',
      'Credits?': 'string',
      'Name?': 'string',
      'Rate?': 'string',
      'Symbol?': 'string',
    })['~standard'],
  },
})
