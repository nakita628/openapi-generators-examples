import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetcitymatchHandler = defineHandler({
  query: { '~standard': type({ license: 'string', city: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })[
      '~standard'
    ],
  },
})
