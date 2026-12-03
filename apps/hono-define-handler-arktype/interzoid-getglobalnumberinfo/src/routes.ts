import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetglobalnumberinfoHandler = defineHandler({
  query: { '~standard': type({ license: 'string', intlnumber: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Code?': 'string',
      'Country?': 'string',
      'Credits?': 'string',
      'Language2?': 'string',
      'Language3?': 'string',
      'Mobile?': 'string',
      'PrimaryCity?': 'string',
      'PrimaryLanguage?': 'string',
      'Region?': 'string',
      'Wealth?': 'string',
    })['~standard'],
  },
})
