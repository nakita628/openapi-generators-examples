import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getEventsHandler = new Hono().get(
  '/get_events',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              emptyEventsList: {
                value: { count: 0, events: [], next: null, previous: null, success: true },
              },
            },
          },
        },
        description: 'a list of events',
      },
    },
    summary: 'the Upcoming for You page',
  }),
  validator(
    'query',
    type({
      'is_filtered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
