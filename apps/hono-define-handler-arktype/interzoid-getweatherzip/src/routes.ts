import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetweatherzipcodeHandler = defineHandler({
  query: { '~standard': type({ license: 'string', zip: 'string' })['~standard'] },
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
