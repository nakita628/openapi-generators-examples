import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { WeekSchema } from '../components'

export const calendarHandler = new Hono().get(
  '/calendar',
  describeRoute({
    description: 'Get calendar of weeks by season',
    operationId: 'getCalendar',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(WeekSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Season calendar',
    tags: ['games'],
  }),
  validator(
    'query',
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
