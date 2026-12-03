import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetcitystandardHandler = defineHandler({
  query: { '~standard': type({ license: 'string', city: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'CityStandard?': 'string', 'Code?': 'string', 'Credits?': 'string' })[
      '~standard'
    ],
  },
})
