import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetcountrystandardHandler = defineHandler({
  query: { '~standard': type({ license: 'string', country: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Code?': 'string', 'CountryStandard?': 'string', 'Credits?': 'string' })[
      '~standard'
    ],
  },
})
