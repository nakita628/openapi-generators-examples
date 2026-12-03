import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetweatherHandler = defineHandler({
  query: { '~standard': type({ license: 'string', city: 'string', state: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'City?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'RelativeHumidity?': 'string',
      'State?': 'string',
      'TempC?': 'string',
      'TempF?': 'string',
      'VisibilityMiles?': 'string',
      'Weather?': 'string',
      'WindDir?': 'string',
      'WindMPH?': 'string',
    })['~standard'],
  },
})
