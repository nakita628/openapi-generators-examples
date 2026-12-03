import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventFilterSchema } from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/paged',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator('json', EventFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/overview',
    sValidator('param', v.object({ eventId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/parameters',
    sValidator('param', v.object({ eventId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
