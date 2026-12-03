import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                ClockTime: z.string().exactOptional(),
                Code: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                CurrentDate: z.string().exactOptional(),
                CurrentTime: z.string().exactOptional(),
                Day: z.string().exactOptional(),
                Hour: z.string().exactOptional(),
                Locale: z.string().exactOptional(),
                Minute: z.string().exactOptional(),
                Month: z.string().exactOptional(),
                MonthNumber: z.string().exactOptional(),
                Second: z.string().exactOptional(),
                TimeStamp: z.string().exactOptional(),
                Weekday: z.string().exactOptional(),
                Year: z.string().exactOptional(),
                Zone: z.string().exactOptional(),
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
  validator('query', z.object({ license: z.string(), locale: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
