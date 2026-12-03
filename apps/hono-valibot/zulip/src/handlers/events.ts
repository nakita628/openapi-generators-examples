import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      v.object({
        queue_id: v.string(),
        last_event_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        dont_block: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    sValidator(
      'form',
      v.object({
        queue_id: v.pipe(
          v.string(),
          v.description(
            'The ID of an event queue that was previously registered via\n`POST /api/v1/register` (see [Register a queue](/api/register-queue)).\n',
          ),
          v.metadata({ examples: ['fb67bf8a-c031-47cc-84cf-ed80accacda8'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
