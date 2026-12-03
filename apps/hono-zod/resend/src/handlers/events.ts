import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateEventRequestSchema,
  UpdateEventRequestSchema,
  SendEventRequestSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events', sValidator('json', CreateEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/send', sValidator('json', SendEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/events/:identifier', sValidator('param', z.object({ identifier: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/events/:identifier',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/:identifier',
    sValidator('param', z.object({ identifier: z.string() })),
    sValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
