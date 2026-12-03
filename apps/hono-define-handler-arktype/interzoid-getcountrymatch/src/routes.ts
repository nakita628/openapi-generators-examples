import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetcountrymatchHandler = defineHandler({
  query: { '~standard': type({ license: 'string', country: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })[
      '~standard'
    ],
  },
})
