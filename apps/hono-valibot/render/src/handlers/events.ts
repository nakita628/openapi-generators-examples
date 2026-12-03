import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator(
    'param',
    v.object({
      eventId: v.pipe(
        v.pipe(v.string(), v.regex(/^evt-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['evt-cph1rs3idesc73a2b2mg'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
