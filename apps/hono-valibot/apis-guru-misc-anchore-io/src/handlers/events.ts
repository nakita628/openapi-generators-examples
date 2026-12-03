import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      v.object({
        source_servicename: v.optional(v.string()),
        source_hostid: v.optional(v.string()),
        event_type: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-_.*]+$/))),
        resource_type: v.optional(v.string()),
        resource_id: v.optional(v.string()),
        level: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    sValidator(
      'query',
      v.partial(v.object({ before: v.string(), since: v.string(), level: v.string() })),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId',
    sValidator('param', v.object({ eventId: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:eventId',
    sValidator('param', v.object({ eventId: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
