import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        'status-types': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'subject-type': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['issue', 'pull', 'commit', 'repository'])),
          )
          .exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications',
    sValidator(
      'query',
      z.object({
        last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
        all: z.string().exactOptional(),
        'status-types': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'to-status': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/notifications/new', (c) => { throw new Error('Not implemented') })
  .get('/notifications/threads/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/notifications/threads/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ 'to-status': z.string().default('read').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
