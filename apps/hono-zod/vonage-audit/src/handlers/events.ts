import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventTypesSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      z.object({
        event_type: EventTypesSchema.exactOptional(),
        date_from: z.string().exactOptional(),
        date_to: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        page: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/events', (c) => { throw new Error('Not implemented') })
  .get('/events/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
