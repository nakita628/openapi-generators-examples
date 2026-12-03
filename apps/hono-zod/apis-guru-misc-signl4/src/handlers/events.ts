import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventFilterSchema } from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/paged',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', EventFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/overview',
    sValidator('param', z.object({ eventId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/parameters',
    sValidator('param', z.object({ eventId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
