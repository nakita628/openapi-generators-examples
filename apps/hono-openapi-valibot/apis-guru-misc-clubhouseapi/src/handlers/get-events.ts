import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        is_filtered: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
