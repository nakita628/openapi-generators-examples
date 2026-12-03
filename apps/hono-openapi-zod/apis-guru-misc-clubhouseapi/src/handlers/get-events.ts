import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      is_filtered: z.stringbool().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
