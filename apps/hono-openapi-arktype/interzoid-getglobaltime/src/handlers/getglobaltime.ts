import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  describeRoute({
    description:
      'Gets the current time for a global locale (city, state, region, or country such as Chicago, London, Paris, Seoul, Spain, Buenos Aires, Hawaii, Moscow, Tokyo, Hanoi, etc.)',
    operationId: 'getglobaltime',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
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
              }),
            ),
          },
        },
        description: 'Current global time in many forms and related information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'locale not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets the current time for a global locale',
    tags: ['Current Global Time'],
  }),
  validator('query', type({ license: 'string', locale: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
