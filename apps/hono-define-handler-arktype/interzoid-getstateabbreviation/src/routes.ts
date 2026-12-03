import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetstateabbreviationHandler = defineHandler({
  query: { '~standard': type({ license: 'string', state: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Abbreviation?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'State?': 'string',
    })['~standard'],
  },
})
