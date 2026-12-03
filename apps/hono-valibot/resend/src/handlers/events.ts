import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events', sValidator('json', CreateEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/send', sValidator('json', SendEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/events/:identifier', sValidator('param', v.object({ identifier: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/events/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    sValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
