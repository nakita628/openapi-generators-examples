import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WeekSchema } from '../components'

export const calendarHandler = new Hono().get(
  '/calendar',
  describeRoute({
    description: 'Get calendar of weeks by season',
    operationId: 'getCalendar',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(WeekSchema).array()) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Season calendar',
    tags: ['games'],
  }),
  validator(
    'query',
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
