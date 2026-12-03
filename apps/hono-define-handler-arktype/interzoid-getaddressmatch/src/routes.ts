import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetaddressmatchHandler = defineHandler({
  query: { '~standard': type({ license: 'string', address: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })[
      '~standard'
    ],
  },
})
