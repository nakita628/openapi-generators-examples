import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetzipcodeinfoHandler = defineHandler({
  query: { '~standard': type({ license: 'string', zip: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'AreaSquareMiles?': 'string',
      'City?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'ElderlyHouseholdPercent?': 'string',
      'FarmerHouseholdPercent?': 'string',
      'IncomePercent100k?': 'string',
      'IncomePercent200k?': 'string',
      'IncomePercent50k?': 'string',
      'Latitude?': 'string',
      'Longitude?': 'string',
      'MarriedHouseholdPercent?': 'string',
      'Population?': 'string',
      'State?': 'string',
      'ZipCode?': 'string',
    })['~standard'],
  },
})
