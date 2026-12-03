import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const noticesHandler = new Hono()
  .get(
    '/notices',
    sValidator(
      'query',
      z.object({ include_hidden: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/notices/stats', (c) => { throw new Error('Not implemented') })
  .get('/notices/muted_checks', (c) => { throw new Error('Not implemented') })
  .delete('/notices/hidden', (c) => { throw new Error('Not implemented') })
  .post(
    '/notices/:notice_id/acknowledge',
    sValidator('param', z.object({ notice_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notices/:notice_id/mute',
    sValidator('param', z.object({ notice_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notices/:notice_id/hidden',
    sValidator('param', z.object({ notice_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
