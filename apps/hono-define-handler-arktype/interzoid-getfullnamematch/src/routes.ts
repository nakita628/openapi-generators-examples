import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetfullnamematchHandler = defineHandler({
  query: { '~standard': type({ license: 'string', fullname: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })[
      '~standard'
    ],
  },
})
