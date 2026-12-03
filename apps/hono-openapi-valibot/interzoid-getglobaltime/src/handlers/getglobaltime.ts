import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  ClockTime: v.string(),
                  Code: v.string(),
                  Credits: v.string(),
                  CurrentDate: v.string(),
                  CurrentTime: v.string(),
                  Day: v.string(),
                  Hour: v.string(),
                  Locale: v.string(),
                  Minute: v.string(),
                  Month: v.string(),
                  MonthNumber: v.string(),
                  Second: v.string(),
                  TimeStamp: v.string(),
                  Weekday: v.string(),
                  Year: v.string(),
                  Zone: v.string(),
                }),
              ),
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
  validator('query', v.object({ license: v.string(), locale: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
