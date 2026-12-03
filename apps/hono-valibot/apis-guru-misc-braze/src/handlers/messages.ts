import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const messagesHandler = new Hono().get(
  '/messages/scheduled_broadcasts',
  sValidator(
    'query',
    v.partial(
      v.object({
        end_time: v.pipe(v.string(), v.metadata({ examples: ['2018-09-01T00:00:00-04:00'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
