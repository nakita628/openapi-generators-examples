import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventTypesSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      v.object({
        event_type: v.optional(EventTypesSchema),
        date_from: v.optional(v.string()),
        date_to: v.optional(v.string()),
        search_text: v.optional(v.string()),
        page: v.optional(v.string()),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/events', (c) => { throw new Error('Not implemented') })
  .get('/events/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
