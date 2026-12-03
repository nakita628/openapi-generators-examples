import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const noticesHandler = new Hono()
  .get(
    '/notices',
    sValidator(
      'query',
      v.object({
        include_hidden: v.optional(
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
  .get('/notices/stats', (c) => { throw new Error('Not implemented') })
  .get('/notices/muted_checks', (c) => { throw new Error('Not implemented') })
  .delete('/notices/hidden', (c) => { throw new Error('Not implemented') })
  .post(
    '/notices/:notice_id/acknowledge',
    sValidator('param', v.object({ notice_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notices/:notice_id/mute',
    sValidator('param', v.object({ notice_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notices/:notice_id/hidden',
    sValidator('param', v.object({ notice_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
