import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetfullnameparsedmatchHandler = defineHandler({
  query: {
    '~standard': type({ license: 'string', firstname: 'string', lastname: 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })[
      '~standard'
    ],
  },
})
