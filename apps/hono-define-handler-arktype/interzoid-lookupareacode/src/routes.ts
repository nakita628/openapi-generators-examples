import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetareacodeHandler = defineHandler({
  query: { '~standard': type({ license: 'string', areacode: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Abbreviation?': 'string',
      'AreaCode?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'Locale?': 'string',
      'PrimaryCity?': 'string',
    })['~standard'],
  },
})
