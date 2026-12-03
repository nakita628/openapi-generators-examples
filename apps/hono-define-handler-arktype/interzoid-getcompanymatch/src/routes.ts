import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetcompanymatchHandler = defineHandler({
  query: { '~standard': type({ license: 'string', company: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })[
      '~standard'
    ],
  },
})
