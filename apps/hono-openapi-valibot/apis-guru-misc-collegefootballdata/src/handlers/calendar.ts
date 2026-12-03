import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { WeekSchema } from '../components'

export const calendarHandler = new Hono().get(
  '/calendar',
  describeRoute({
    description: 'Get calendar of weeks by season',
    operationId: 'getCalendar',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(WeekSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Season calendar',
    tags: ['games'],
  }),
  validator(
    'query',
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
