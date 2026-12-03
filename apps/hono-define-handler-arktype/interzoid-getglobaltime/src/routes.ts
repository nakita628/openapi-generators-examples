import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetglobaltimeHandler = defineHandler({
  query: { '~standard': type({ license: 'string', locale: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'ClockTime?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'CurrentDate?': 'string',
      'CurrentTime?': 'string',
      'Day?': 'string',
      'Hour?': 'string',
      'Locale?': 'string',
      'Minute?': 'string',
      'Month?': 'string',
      'MonthNumber?': 'string',
      'Second?': 'string',
      'TimeStamp?': 'string',
      'Weekday?': 'string',
      'Year?': 'string',
      'Zone?': 'string',
    })['~standard'],
  },
})
